import PropTypes from 'prop-types'
import React from 'react'
import { PivotTableCell } from './PivotTableCell.js'
import { usePivotTableEngine } from './PivotTableEngineContext.js'
import { PivotTableHeaderCell } from './PivotTableHeaderCell.js'
import { PivotTableSortIcon } from './PivotTableSortIcon.js'
import { cell as cellStyle } from './styles/PivotTable.style.js'

export const PivotTableColumnHeaderCell = ({
    clippingResult,
    index,
    level,
    onSortByColumn,
    sortBy,
}) => {
    const engine = usePivotTableEngine()

    const width =
        engine.adaptiveClippingController.columns.sizes[engine.columnMap[index]]
            ?.size
    const height = engine.adaptiveClippingController.rows.headerSizes[level]
    const isLeafLevel = level === engine.columnDepth - 1
    const lineCount =
        engine.adaptiveClippingController.getColumnHeaderRowLineCount(level)
    const isWrappedSpanningHeader = !isLeafLevel && lineCount > 1

    return (
        <PivotTableHeaderCell
            axisClippingResult={clippingResult.columns}
            index={index}
            level={level}
            getHeader={(idx) => engine.getColumnHeader(idx)}
            showHierarchy={engine.visualization.showHierarchy}
            render={(header) => {
                const isSortable =
                    isLeafLevel && header.span === 1 && engine.isSortable(index)

                const style = {
                    cursor: isSortable ? 'pointer' : 'default',
                    width,
                    height,
                    whiteSpace:
                        isLeafLevel || isWrappedSpanningHeader
                            ? 'pre-line'
                            : 'nowrap',
                }

                /* The row has room for the label of a header with all its
                 * columns in view. With some of them clipped the label needs
                 * more lines, and these must not make the row any higher. */
                const labelStyle = isWrappedSpanningHeader
                    ? {
                          display: '-webkit-box',
                          WebkitBoxOrient: 'vertical',
                          WebkitLineClamp: lineCount,
                          maxHeight: lineCount * engine.fontSize,
                      }
                    : undefined

                if (engine.options.fixColumnHeaders) {
                    style.top =
                        engine.adaptiveClippingController.getColumnHeaderRowOffset(
                            level
                        )
                    // left value for the column header cells should be sum of row headers' width when engine.options.fixRowHeaders is true
                    style.left = engine.options.fixRowHeaders
                        ? engine.rowHeaderPixelWidth
                        : 0
                }

                return (
                    <PivotTableCell
                        isHeader
                        classes={[
                            header.label &&
                            header.label !== 'Total' &&
                            header.label !== 'Subtotal' // TODO: Actually look up the column type!
                                ? 'column-header'
                                : 'empty-header',
                            {
                                'fixed-header': engine.options.fixColumnHeaders,
                                'top-edge-header': level === 0,
                            },
                        ]}
                        colSpan={header.span}
                        title={header.label}
                        style={style}
                        onClick={
                            isSortable ? () => onSortByColumn(index) : undefined
                        }
                    >
                        <style jsx>{cellStyle}</style>
                        <div className="column-header-inner">
                            <span
                                className="column-header-label"
                                data-test="visualization-column-header"
                                style={{ ...labelStyle, ...header.style }}
                            >
                                {header.label}
                            </span>
                            {isSortable ? (
                                <PivotTableSortIcon
                                    index={index}
                                    sortBy={sortBy}
                                />
                            ) : null}
                        </div>
                    </PivotTableCell>
                )
            }}
        />
    )
}

PivotTableColumnHeaderCell.propTypes = {
    clippingResult: PropTypes.shape({
        columns: PropTypes.object.isRequired,
    }).isRequired,
    index: PropTypes.number.isRequired,
    level: PropTypes.number.isRequired,
    onSortByColumn: PropTypes.func.isRequired,
    sortBy: PropTypes.shape({
        column: PropTypes.number.isRequired,
        order: PropTypes.number.isRequired,
    }),
}
