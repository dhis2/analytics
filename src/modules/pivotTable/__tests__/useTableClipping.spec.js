import { renderHook } from '@testing-library/react'
import { clipPartitionedAxis } from '../clipPartitionedAxis.js'
import { useScrollPosition } from '../useScrollPosition.js'
import { useTableClipping } from '../useTableClipping.js'

jest.mock('../useScrollPosition.js', () => ({ useScrollPosition: jest.fn() }))
jest.mock('../clipPartitionedAxis.js', () => ({
    clipPartitionedAxis: jest.fn(() => ({ indices: [], pre: 0, post: 0 })),
}))

const FONT_SIZE = 11
const CELL_PADDING = 4
// The height of one title row: font size, padding and border
const LINE_HEIGHT = FONT_SIZE + CELL_PADDING * 2 + 2
const COLUMN_HEADER_SIZE = 60
const VIEWPORT_HEIGHT = 500

const createEngine = ({
    title,
    subtitle,
    filters,
    fixColumnHeaders = false,
}) => {
    const axis = {
        headerSize: COLUMN_HEADER_SIZE,
        partitions: [],
        sizes: [],
        totalSize: 1000,
    }

    return {
        fontSize: FONT_SIZE,
        cellPadding: CELL_PADDING,
        options: { title, subtitle, fixColumnHeaders },
        visualization: { filters },
        adaptiveClippingController: { rows: axis, columns: axis },
        rowMap: [],
        columnMap: [],
    }
}

const clipRowsAt = (scrollY, engineOptions) => {
    useScrollPosition.mockReturnValue({ x: 0, y: scrollY })
    clipPartitionedAxis.mockClear()

    renderHook(() =>
        useTableClipping({
            containerRef: { current: null },
            width: 800,
            height: VIEWPORT_HEIGHT,
            engine: createEngine(engineOptions),
        })
    )

    // The first call clips the rows, the second one the columns
    const { viewportPosition, viewportWidth } =
        clipPartitionedAxis.mock.calls[0][0]

    return { viewportPosition, viewportWidth }
}

const ALL_TITLE_ROWS = {
    title: 'Title',
    subtitle: 'Subtitle',
    filters: [{ dimension: 'pe' }],
}

describe('useTableClipping', () => {
    describe('rows, with column headers that scroll away', () => {
        it('starts the body below the column headers', () => {
            expect(clipRowsAt(100, {})).toEqual({
                viewportPosition: 100 - COLUMN_HEADER_SIZE,
                viewportWidth: VIEWPORT_HEIGHT,
            })
        })

        it('starts the body below the title, subtitle and filter rows', () => {
            const titleRowsSize = 3 * LINE_HEIGHT

            expect(clipRowsAt(200, ALL_TITLE_ROWS)).toEqual({
                viewportPosition: 200 - COLUMN_HEADER_SIZE - titleRowsSize,
                viewportWidth: VIEWPORT_HEIGHT,
            })
            expect(clipRowsAt(10, ALL_TITLE_ROWS)).toEqual({
                viewportPosition: 0,
                viewportWidth:
                    VIEWPORT_HEIGHT - (COLUMN_HEADER_SIZE + titleRowsSize - 10),
            })
        })

        it('counts the filter row on its own', () => {
            expect(clipRowsAt(200, { filters: [{ dimension: 'pe' }] })).toEqual(
                {
                    viewportPosition: 200 - COLUMN_HEADER_SIZE - LINE_HEIGHT,
                    viewportWidth: VIEWPORT_HEIGHT,
                }
            )
        })
    })

    describe('rows, with fixed column headers', () => {
        it('starts the body below the fixed column headers', () => {
            expect(clipRowsAt(100, { fixColumnHeaders: true })).toEqual({
                viewportPosition: 100,
                viewportWidth: VIEWPORT_HEIGHT - COLUMN_HEADER_SIZE,
            })
        })

        /* The title rows are not fixed: they scroll away above the fixed
         * column headers. */
        it('leaves out the title rows that scrolled away', () => {
            const titleRowsSize = 3 * LINE_HEIGHT
            const options = { ...ALL_TITLE_ROWS, fixColumnHeaders: true }

            expect(clipRowsAt(200, options)).toEqual({
                viewportPosition: 200 - titleRowsSize,
                viewportWidth: VIEWPORT_HEIGHT - COLUMN_HEADER_SIZE,
            })
            expect(clipRowsAt(10, options)).toEqual({
                viewportPosition: 0,
                viewportWidth:
                    VIEWPORT_HEIGHT - COLUMN_HEADER_SIZE - (titleRowsSize - 10),
            })
        })
    })
})
