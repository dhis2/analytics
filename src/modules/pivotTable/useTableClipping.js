import { useMemo } from 'react'
import { clipPartitionedAxis } from './clipPartitionedAxis.js'
import { CLIPPED_AXIS_PARTITION_SIZE_PX } from './pivotTableConstants.js'
import { useScrollPosition } from './useScrollPosition.js'

export const useTableClipping = ({ containerRef, width, height, engine }) => {
    const scrollPosition = useScrollPosition(containerRef)

    const lineHeight = engine.fontSize + engine.cellPadding * 2 + 2
    const hasFilterRow = Boolean(engine.visualization.filters?.length)
    const rows = useMemo(() => {
        // The title, subtitle and filter rows, as `PivotTableTitleRows` renders them
        const titleRowsSize =
            [
                engine.options.title,
                engine.options.subtitle,
                hasFilterRow,
            ].filter(Boolean).length * lineHeight
        const columnHeadersSize =
            engine.adaptiveClippingController.rows.headerSize
        const hiddenTitleRowsSize = Math.min(scrollPosition.y, titleRowsSize)
        // Fixed column headers stay in view, the title rows above them scroll away
        const viewportPosition = engine.options.fixColumnHeaders
            ? scrollPosition.y - hiddenTitleRowsSize
            : Math.max(0, scrollPosition.y - titleRowsSize - columnHeadersSize)
        const viewportWidth =
            height -
            (engine.options.fixColumnHeaders
                ? titleRowsSize - hiddenTitleRowsSize + columnHeadersSize
                : Math.max(
                      titleRowsSize + columnHeadersSize - scrollPosition.y,
                      0
                  ))

        return clipPartitionedAxis({
            partitionSize: CLIPPED_AXIS_PARTITION_SIZE_PX,
            partitions: engine.adaptiveClippingController.rows.partitions,
            axisMap: engine.rowMap,
            widthMap: engine.adaptiveClippingController.rows.sizes,
            viewportWidth,
            viewportPosition,
            totalWidth: engine.adaptiveClippingController.rows.totalSize,
        })
    }, [
        scrollPosition.y,
        height,
        lineHeight,
        engine.adaptiveClippingController.rows.headerSize,
        engine.adaptiveClippingController.rows.partitions,
        engine.adaptiveClippingController.rows.sizes,
        engine.adaptiveClippingController.rows.totalSize,
        engine.options.fixColumnHeaders,
        engine.rowMap,
        engine.options.title,
        engine.options.subtitle,
        hasFilterRow,
    ])
    const columns = useMemo(() => {
        const viewportPosition = Math.max(
            0,
            engine.options.fixRowHeaders
                ? scrollPosition.x
                : scrollPosition.x -
                      engine.adaptiveClippingController.columns.headerSize
        )
        const viewportWidth =
            width -
            (engine.options.fixRowHeaders
                ? engine.adaptiveClippingController.columns.headerSize
                : Math.max(
                      engine.adaptiveClippingController.columns.headerSize -
                          scrollPosition.x,
                      0
                  ))
        return clipPartitionedAxis({
            partitionSize: CLIPPED_AXIS_PARTITION_SIZE_PX,
            partitions: engine.adaptiveClippingController.columns.partitions,
            axisMap: engine.columnMap,
            widthMap: engine.adaptiveClippingController.columns.sizes,
            viewportWidth,
            viewportPosition,
            totalWidth: engine.adaptiveClippingController.columns.totalSize,
        })
    }, [
        scrollPosition.x,
        width,
        engine.adaptiveClippingController.columns.headerSize,
        engine.adaptiveClippingController.columns.partitions,
        engine.adaptiveClippingController.columns.sizes,
        engine.adaptiveClippingController.columns.totalSize,
        engine.options.fixRowHeaders,
        engine.columnMap,
    ])

    return {
        rows,
        columns,
        scrollPosition,
    }
}
