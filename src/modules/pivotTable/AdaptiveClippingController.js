import { headerStacksAreEqual } from './getHeaderForDisplay.js'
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

    getHeaderLabel(header) {
        return this.engine.visualization.showHierarchy && header?.hierarchy
            ? header.hierarchy.join(' / ')
            : header?.name
    }

    // The label is wrapped at every opportunity the width allows, which is
    // what the browser does. This only holds when no word is wider than the
    // width: a single word is never broken.
    measureWrappedHeight(label, width) {
        return this.measureText(label, {
            maxWidth: width,
            justifyBuffer: width,
        }).height
    }

    finalizeAxis(axis) {
        axis.headerSize = 0

        const isColumn = axis.orientation === 'column'

        const map = isColumn ? this.engine.columnMap : this.engine.rowMap
        const getHeader = (index) =>
            isColumn
                ? this.engine.getRawColumnHeader(index)
                : this.engine.getRawRowHeader(index)

        // What the row of leaf column headers needs for the cells that are
        // not column headers (the dimension labels)
        const leafHeaderRowIndex = this.engine.columnDepth - 1
        const leafHeaderRowBaseSize =
            this.rows.headerSizes[leafHeaderRowIndex] || 0
        const leafColumnHeaders = []

        map.forEach((index, mapIndex) => {
            const headerStack = getHeader(index)
            headerStack.forEach((header, level) => {
                const label = this.getHeaderLabel(header)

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
                        if (isLeafHeader) {
                            leafColumnHeaders[mapIndex] = {
                                label,
                                height: headerSize.height,
                            }
                        }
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
            const widenedColumns = this.fitSpanningColumnHeaders(axis)

            if (widenedColumns.size) {
                // A leaf header that got more room might need fewer lines
                let leafHeaderRowSize = leafHeaderRowBaseSize
                leafColumnHeaders.forEach((leafHeader, mapIndex) => {
                    if (widenedColumns.has(mapIndex)) {
                        leafHeader.height = this.measureWrappedHeight(
                            leafHeader.label,
                            axis.sizes[map[mapIndex]].size -
                                this.cellSpacing -
                                (this.engine.isSortable(mapIndex)
                                    ? this.engine.scrollIconBuffer
                                    : 0)
                        )
                    }
                    leafHeaderRowSize = Math.max(
                        leafHeaderRowSize,
                        leafHeader.height
                    )
                })
                this.rows.headerSizes[leafHeaderRowIndex] = leafHeaderRowSize
            }
        }

        this.populateAxisPartitions(axis)
    }

    /* A column header above the leaf level spans the columns below it, and
     * these get their width from their own content. Where that leaves too
     * little room for the label of the header, the label wraps, as the label
     * of a leaf header does. The columns are widened only as far as the
     * wrapped label needs, i.e. to the width of its longest line.
     * Returns the positions in the column map of the widened columns. */
    fitSpanningColumnHeaders(axis) {
        const map = this.engine.columnMap
        const depth = this.engine.dimensionLookup.columns.length
        const widenedColumns = new Set()

        if (depth < 2) {
            return widenedColumns
        }

        const headerStacks = map.map((index) =>
            this.engine.getRawColumnHeader(index)
        )
        const getAvailableWidth = (start, end) => {
            let size = 0
            for (let i = start; i < end; ++i) {
                size += axis.sizes[map[i]].size
            }
            return size - this.cellSpacing
        }
        // The same groups as the ones that are rendered as one header cell
        // when no column is clipped
        const forEachSpanningHeader = (level, callback) => {
            let start = 0
            while (start < map.length) {
                let end = start + 1
                while (
                    end < map.length &&
                    headerStacksAreEqual(
                        headerStacks[start],
                        headerStacks[end],
                        level
                    )
                ) {
                    ++end
                }
                const label = this.getHeaderLabel(headerStacks[start][level])
                if (label) {
                    callback(label, start, end)
                }
                start = end
            }
        }

        // Widths: from the level above the leaves and up, as widening the
        // columns of a header also gives the headers above it more room
        for (let level = depth - 2; level >= 0; --level) {
            forEachSpanningHeader(level, (label, start, end) => {
                const availableWidth = getAvailableWidth(start, end)
                const { width } = this.measureText(label, {
                    maxWidth: Math.max(CLIPPED_CELL_MIN_SIZE, availableWidth),
                })
                const missingWidth = Math.ceil(width) - availableWidth

                if (missingWidth > 0) {
                    const columnShare = Math.ceil(missingWidth / (end - start))
                    for (let i = start; i < end; ++i) {
                        axis.sizes[map[i]].size += columnShare
                        widenedColumns.add(i)
                    }
                }
            })
        }

        // Heights: only now the widths are final
        for (let level = 0; level < depth - 1; ++level) {
            const rowIndex = this.engine.columnDepth - depth + level
            forEachSpanningHeader(level, (label, start, end) => {
                this.rows.headerSizes[rowIndex] = Math.max(
                    this.rows.headerSizes[rowIndex] || 0,
                    this.measureWrappedHeight(
                        label,
                        getAvailableWidth(start, end)
                    )
                )
            })
        }

        return widenedColumns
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
        const size = this.rows.headerSizes[level]
        return size
            ? Math.max(
                  1,
                  Math.round((size - this.cellSpacing) / this.engine.fontSize)
              )
            : 1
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
