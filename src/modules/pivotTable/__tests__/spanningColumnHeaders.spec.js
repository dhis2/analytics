import { PivotTableEngine } from '../PivotTableEngine.js'

/* jsdom does not implement the canvas 2d context the engine measures text
 * with. Every character is 6px wide here, which makes the sizes below easy
 * to follow: the font size is 11px (one line) and a cell adds 12px of
 * padding and border to its content. */
const CHAR_WIDTH = 6
const LINE_HEIGHT = 11
const CELL_SPACING = 12
const SORT_ICON = 13

beforeAll(() => {
    jest.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
        () => ({
            measureText: (text) => ({ width: text.length * CHAR_WIDTH }),
        })
    )
})

afterAll(() => {
    jest.restoreAllMocks()
})

const LONG_NAME = 'Alpha beta gamma delta'

const buildEngine = ({
    columns,
    rows = { pe: ['January', 'February'] },
    visualization = {},
    skip = () => false,
}) => {
    const dimensions = { ...columns, ...rows }
    const dimensionIds = Object.keys(dimensions)
    const items = {}
    const metaDimensions = {}
    dimensionIds.forEach((dimensionId) => {
        items[dimensionId] = { name: dimensionId }
        metaDimensions[dimensionId] = dimensions[dimensionId].map(
            (_, index) => `${dimensionId}${index}`
        )
        dimensions[dimensionId].forEach((name, index) => {
            items[`${dimensionId}${index}`] = {
                uid: `${dimensionId}${index}`,
                name,
            }
        })
    })

    const dataRows = dimensionIds
        .reduce(
            (combinations, dimensionId) =>
                combinations.flatMap((combination) =>
                    metaDimensions[dimensionId].map((id) => [
                        ...combination,
                        id,
                    ])
                ),
            [[]]
        )
        .filter((combination) => !skip(combination))
        .map((combination) => [...combination, '1'])

    return new PivotTableEngine({
        visualization: {
            columns: Object.keys(columns).map((dimension) => ({ dimension })),
            rows: Object.keys(rows).map((dimension) => ({ dimension })),
            filters: [],
            ...visualization,
        },
        data: {
            headers: [
                ...dimensionIds.map((name) => ({ name, meta: true })),
                { name: 'value', meta: false },
            ],
            metaData: { items, dimensions: metaDimensions },
            rows: dataRows,
        },
    })
}

const columnSizes = (engine) =>
    engine.columnMap.map(
        (index) => engine.adaptiveClippingController.columns.sizes[index].size
    )
const headerRowSizes = (engine) => [
    ...engine.adaptiveClippingController.rows.headerSizes,
]
const cellSize = (lines) => lines * LINE_HEIGHT + CELL_SPACING

describe('column headers above the leaf level', () => {
    it('wraps a label that does not fit the one column below it', () => {
        const engine = buildEngine({
            columns: { dx: [LONG_NAME, 'Short'], ou: ['Bo'] },
        })

        /* "Bo" and its sort icon need 25px, the longest word of the label
         * 30px: the column is widened as far as that word needs it. */
        expect(columnSizes(engine)).toEqual([
            5 * CHAR_WIDTH + CELL_SPACING,
            5 * CHAR_WIDTH + CELL_SPACING,
        ])
        // One word a line
        expect(headerRowSizes(engine)).toEqual([cellSize(4), cellSize(1)])
    })

    it('wraps a label at the summed width of the columns below it', () => {
        const engine = buildEngine({
            columns: { dx: [LONG_NAME], ou: ['Bo', 'Kenema'] },
        })

        const [bo, kenema] = columnSizes(engine)
        const availableWidth = bo + kenema - CELL_SPACING

        // "Alpha beta gamma" / "delta"
        expect(availableWidth).toBeGreaterThanOrEqual(
            'Alpha beta gamma'.length * CHAR_WIDTH
        )
        expect(availableWidth).toBeLessThan(LONG_NAME.length * CHAR_WIDTH)
        expect(headerRowSizes(engine)).toEqual([cellSize(2), cellSize(1)])
    })

    it('never makes a column narrower than a word of the label', () => {
        const engine = buildEngine({
            columns: {
                dx: ['Hexachlorocyclohexanedihydrodiol in water'],
                ou: ['Bo'],
            },
        })

        expect(columnSizes(engine)[0] - CELL_SPACING).toBeGreaterThanOrEqual(
            'Hexachlorocyclohexanedihydrodiol'.length * CHAR_WIDTH
        )
    })

    it('leaves a table alone when all labels fit on their one line', () => {
        const columns = (topLabel) => ({
            ou: [topLabel],
            dx: ['ANC 1st visit', 'ANC 2nd visit', 'ANC 3rd visit'],
        })
        const engine = buildEngine({ columns: columns('Sierra Leone') })
        const reference = buildEngine({ columns: columns('X') })

        expect(columnSizes(engine)).toEqual(columnSizes(reference))
        expect(headerRowSizes(engine)).toEqual(headerRowSizes(reference))
        expect(headerRowSizes(engine)[0]).toBe(cellSize(1))
    })

    it('gives a leaf header fewer lines when its column was widened', () => {
        const narrow = buildEngine({
            columns: { dx: ['Short'], ou: ['Sierra Leone'] },
        })
        const widened = buildEngine({
            columns: {
                dx: ['Hexachlorocyclohexanedihydrodiol'],
                ou: ['Sierra Leone'],
            },
        })

        // "Sierra" / "Leone" above the single digit values
        expect(headerRowSizes(narrow)[1]).toBe(cellSize(2))
        expect(headerRowSizes(widened)[1]).toBe(cellSize(1))
        expect(
            columnSizes(widened)[0] - CELL_SPACING - SORT_ICON
        ).toBeGreaterThanOrEqual('Sierra Leone'.length * CHAR_WIDTH)
    })

    it('fits the levels from the bottom up when there are more than two', () => {
        const engine = buildEngine({
            columns: {
                dx: [LONG_NAME],
                ou: ['Western Area Rural'],
                co: ['Fixed'],
            },
        })

        const availableWidth = columnSizes(engine)[0] - CELL_SPACING

        /* The leaf header and its sort icon are what the column takes its
         * width from, and both labels above it wrap to one word a line. */
        expect(availableWidth).toBe('Fixed'.length * CHAR_WIDTH + SORT_ICON)
        expect(headerRowSizes(engine)).toEqual([
            cellSize(4),
            cellSize(3),
            cellSize(1),
        ])
    })

    it('only looks at the columns that are shown', () => {
        const engine = buildEngine({
            columns: { dx: [LONG_NAME, 'Short'], ou: ['Bo', 'Kenema'] },
            visualization: { hideEmptyColumns: true },
            // No data for the long name in Kenema
            skip: ([dx, ou]) => dx === 'dx0' && ou === 'ou1',
        })

        expect(engine.columnMap).toHaveLength(3)
        // One word a line, as only the "Bo" column is left below the label
        expect(headerRowSizes(engine)[0]).toBe(cellSize(4))
    })

    it('leaves subtotal and total columns out of it', () => {
        const columns = (name) => ({ dx: [name, 'Short'], ou: ['Bo'] })
        const visualization = { rowSubTotals: true, rowTotals: true }
        const engine = buildEngine({
            columns: columns(LONG_NAME),
            visualization,
        })
        const reference = buildEngine({ columns: columns('X'), visualization })

        // Bo, Subtotal, Bo, Subtotal, Total
        expect(columnSizes(engine)).toHaveLength(5)
        ;[1, 3, 4].forEach((column) =>
            expect(columnSizes(engine)[column]).toBe(
                columnSizes(reference)[column]
            )
        )
    })

    it('tells where a header row starts and how many lines it has', () => {
        const engine = buildEngine({
            columns: { dx: [LONG_NAME, 'Short'], ou: ['Bo'] },
        })
        const controller = engine.adaptiveClippingController

        expect(controller.getColumnHeaderRowOffset(0)).toBe(0)
        expect(controller.getColumnHeaderRowOffset(1)).toBe(cellSize(4))
        expect(controller.getColumnHeaderRowLineCount(0)).toBe(4)
        expect(controller.getColumnHeaderRowLineCount(1)).toBe(1)
    })

    it('keeps the clipping sizes in step with the widened columns', () => {
        const engine = buildEngine({
            columns: { dx: [LONG_NAME, 'Short'], ou: ['Bo'] },
        })
        const { columns } = engine.adaptiveClippingController
        const sizes = columnSizes(engine)

        expect(columns.totalSize).toBe(sizes[0] + sizes[1])
        expect(columns.sizes[engine.columnMap[1]].pre).toBe(sizes[0])
    })
})
