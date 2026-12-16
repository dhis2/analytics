import { getHeaderForDisplay } from './getHeaderForDisplay.js'
import { measureTextWithWrapping } from './measureText.js'
import {
    CLIPPED_AXIS_PARTITION_SIZE_PX,
    CLIPPED_CELL_MIN_SIZE,
} from './pivotTableConstants.js'

export class AdaptiveClippingController {
    columns
    rows
    engine

    constructor(engine) {
        this.engine = engine
        this.reset()
    }

    addSize({ row, column }, { width, height }) {
        if (column >= 0) {
            const columnSize = this.columns.sizes[column] || {
                pre: 0,
                size: 0,
            }
            columnSize.size = Math.max(columnSize.size, width)
            this.columns.sizes[column] = columnSize
        } else {
            const index = this.engine.rowDepth + column
            this.columns.headerSizes[index] = Math.max(
                this.columns.headerSizes[index] || 0,
                width
            )
        }

        if (row >= 0) {
            const rowSize = this.rows.sizes[row] || {
                pre: 0,
                size: 0,
            }
            rowSize.size = Math.max(rowSize.size, height)
            this.rows.sizes[row] = rowSize
        } else {
            const index = this.engine.columnDepth + row
            this.rows.headerSizes[index] = Math.max(
                this.rows.headerSizes[index] || 0,
                height
            )
        }
    }

    add({ row, column }, renderedValue) {
        this.addSize({ row, column }, this.measureText(renderedValue))
    }

    measureText(renderedValue, options = {}) {
        return measureTextWithWrapping(renderedValue, {
            fontSize: this.engine.fontSize,
            ...options,
        })
    }

    get cellSpacing() {
        return this.engine.cellPadding * 2 + /*border*/ 2
    }

    getCellSize(contentSize) {
        return Math.ceil(contentSize) + this.cellSpacing
    }

    finalizeAxis(axis) {
        axis.headerSize = 0

        const isColumn = axis.orientation === 'column'

        const map = isColumn ? this.engine.columnMap : this.engine.rowMap
        const getHeader = (index) =>
            isColumn
                ? this.engine.getRawColumnHeader(index)
                : this.engine.getRawRowHeader(index)

        map.forEach((index, mapIndex) => {
            const headerStack = getHeader(index)
            headerStack.forEach((header, level) => {
                const label =
                    this.engine.visualization.showHierarchy && header?.hierarchy
                        ? header.hierarchy.join(' / ')
                        : header?.name

                if (label) {
                    const isLeafHeader = level === headerStack.length - 1
                    if (isColumn) {
                        const headerSize = this.measureText(label, {
                            maxWidth: isLeafHeader
                                ? Math.max(
                                      CLIPPED_CELL_MIN_SIZE,
                                      axis.sizes[index]?.size || 0
                                  )
                                : 0,
                            ...header.style,
                        })
                        this.addSize(
                            { row: -headerStack.length + level, column: index },
                            {
                                height: headerSize.height,
                                width: isLeafHeader
                                    ? headerSize.width +
                                      (this.engine.isSortable(mapIndex)
                                          ? this.engine.scrollIconBuffer
                                          : 0)
                                    : 0,
                            }
                        )
                    } else {
                        const headerSize = this.measureText(label, {})
                        this.addSize(
                            { row: index, column: -headerStack.length + level },
                            {
                                height: isLeafHeader ? headerSize.height : 0,
                                width: headerSize.width,
                            }
                        )
                    }
                }
            })

            axis.sizes[index] = {
                pre: 0,
                size: this.getCellSize(axis.sizes[index]?.size),
            }
        })

        if (isColumn) {
            this.fitSpanningColumnHeaders()
        }

        this.populateAxisPartitions(axis)
    }

    /* A column header above the leaf level spans the columns below it, and
     * these get their width from their own content. Where that leaves too
     * little room for the label of the header, the label wraps, as the label
     * of a leaf header does. The columns are only widened for a word that is
     * too long to fit. */
    fitSpanningColumnHeaders() {
        const map = this.engine.columnMap

        // The headers are the ones that are rendered when no column is
        // clipped, from the level above the leaves and up: widening the
        // columns of a header also gives the headers above it more room
        const forEachSpanningHeader = (callback) => {
            for (let level = this.engine.columnDepth - 2; level >= 0; --level) {
                for (let index = 0, span; index < map.length; index += span) {
                    const header = getHeaderForDisplay({
                        start: 0,
                        count: map.length,
                        index,
                        dimensionLevel: level,
                        getHeader: (i) => this.engine.getColumnHeader(i),
                        showHierarchy: this.engine.visualization.showHierarchy,
                    })
                    span = header.span
                    if (header.label) {
                        const columnSizes = map
                            .slice(index, index + span)
                            .map((column) => this.columns.sizes[column])
                        callback(header.label, columnSizes, level)
                    }
                }
            }
        }
        // A justifyBuffer of the full width wraps the label wherever there is
        // a space, which is what the browser does
        const measure = (label, columnSizes) => {
            const availableWidth = columnSizes.reduce(
                (sum, { size }) => sum + size,
                -this.cellSpacing
            )
            const { width, height } = this.measureText(label, {
                maxWidth: availableWidth,
                justifyBuffer: availableWidth,
            })
            return { missingWidth: Math.ceil(width) - availableWidth, height }
        }

        forEachSpanningHeader((label, columnSizes) => {
            const { missingWidth } = measure(label, columnSizes)
            if (missingWidth > 0) {
                const share = Math.ceil(missingWidth / columnSizes.length)
                columnSizes.forEach((columnSize) => {
                    columnSize.size += share
                })
            }
        })

        // The heights can only be measured once all the widths are final
        forEachSpanningHeader((label, columnSizes, level) => {
            this.rows.headerSizes[level] = Math.max(
                this.rows.headerSizes[level],
                measure(label, columnSizes).height
            )
        })
    }

    // The summed height of the column header rows above the given one
    getColumnHeaderRowOffset(level) {
        let offset = 0
        for (let i = 0; i < level; ++i) {
            offset +=
                this.rows.headerSizes[i] ??
                this.getCellSize(this.engine.fontSize)
        }
        return offset
    }

    // The number of lines the column header row has room for
    getColumnHeaderRowLineCount(level) {
        return (
            Math.round(
                (this.rows.headerSizes[level] - this.cellSpacing) /
                    this.engine.fontSize
            ) || 1
        )
    }

    populateAxisPartitions(axis) {
        axis.totalSize = 0
        axis.partitions = []
        let nextPartitionPx = 0

        const isColumn = axis.orientation === 'column'
        const map = isColumn ? this.engine.columnMap : this.engine.rowMap
        map.forEach((index, mapIndex) => {
            if (axis.totalSize >= nextPartitionPx) {
                axis.partitions.push(mapIndex)
                nextPartitionPx += CLIPPED_AXIS_PARTITION_SIZE_PX
            }
            axis.sizes[index].pre = axis.totalSize
            axis.totalSize += axis.sizes[index].size
        })
    }

    resetRowPartitions() {
        this.populateAxisPartitions(this.rows)
    }

    finalize() {
        if (this.engine.visualization.showDimensionLabels) {
            const columnDimensionCount =
                this.engine.dimensionLookup.columnHeaders.length
            const rowDimensionCount =
                this.engine.dimensionLookup.rowHeaders.length
            this.engine.dimensionLookup.columnHeaders.forEach(
                (_, columnLevel) => {
                    this.engine.dimensionLookup.rowHeaders.forEach(
                        (_, rowLevel) => {
                            const label = this.engine.getDimensionLabel(
                                rowLevel,
                                columnLevel
                            )
                            if (label) {
                                this.add(
                                    {
                                        row: -rowDimensionCount + rowLevel,
                                        column:
                                            -columnDimensionCount + columnLevel,
                                    },
                                    label
                                )
                            }
                        }
                    )
                }
            )
        }

        this.finalizeAxis(this.columns)
        this.finalizeAxis(this.rows)

        this.columns.headerSize = 0
        this.columns.headerSizes = this.columns.headerSizes.map((size) => {
            const paddedSize = this.getCellSize(size)
            this.columns.headerSize += paddedSize
            return paddedSize
        })

        this.rows.headerSize = 0
        this.rows.headerSizes = this.rows.headerSizes.map((size) => {
            const paddedSize = this.getCellSize(size)
            this.rows.headerSize += paddedSize
            return paddedSize
        })
    }

    reset() {
        this.columns = {
            orientation: 'column',
            totalSize: 0,
            headerSize: 0,
            sizes: [],
            partitions: [],
            headerSizes: [],
        }
        this.rows = {
            orientation: 'row',
            totalSize: 0,
            headerSize: 0,
            sizes: [],
            partitions: [],
            headerSizes: [],
        }
    }
}
