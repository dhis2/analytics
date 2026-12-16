import { render } from '@testing-library/react'
import React from 'react'
import PivotTable from '../PivotTable.js'

/* jsdom does not implement the canvas 2d context the engine measures text
 * with. Every character is 6px wide here. The font size is 11px (one line)
 * and a cell adds 12px of padding and border to its content. */
const CHAR_WIDTH = 6
const cellSize = (lines) => lines * 11 + 12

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

/* The container renders nothing at all until it has a size, and jsdom reports
 * every element as 0 x 0. */
jest.mock('../../../modules/pivotTable/useParentSize.js', () => ({
    useParentSize: () => ({ width: 800, height: 600 }),
}))

// Data in the columns with a single org unit below it, as in DHIS2-21259
const buildData = (dataNames) => ({
    headers: [
        { name: 'dx', meta: true },
        { name: 'ou', meta: true },
        { name: 'pe', meta: true },
        { name: 'value', meta: false },
    ],
    metaData: {
        items: {
            dx: { name: 'Data' },
            ou: { name: 'Organisation unit' },
            pe: { name: 'Period' },
            ou0: { uid: 'ou0', name: 'Bo' },
            pe0: { uid: 'pe0', name: 'January' },
            pe1: { uid: 'pe1', name: 'February' },
            ...Object.fromEntries(
                dataNames.map((name, index) => [
                    `dx${index}`,
                    { uid: `dx${index}`, name },
                ])
            ),
        },
        dimensions: {
            dx: dataNames.map((_, index) => `dx${index}`),
            ou: ['ou0'],
            pe: ['pe0', 'pe1'],
        },
    },
    rows: dataNames.flatMap((_, index) => [
        [`dx${index}`, 'ou0', 'pe0', '1'],
        [`dx${index}`, 'ou0', 'pe1', '2'],
    ]),
})

const renderHeaderRows = (dataNames, options = {}) => {
    const { container } = render(
        <PivotTable
            visualization={{
                columns: [{ dimension: 'dx' }, { dimension: 'ou' }],
                rows: [{ dimension: 'pe' }],
                filters: [],
                showHierarchy: false,
                ...options,
            }}
            data={buildData(dataNames)}
        />
    )
    return [...container.querySelectorAll('thead tr')].map((row) => {
        const [cornerCell, ...headers] = [...row.querySelectorAll('th')]
        return { cornerCell, headers }
    })
}

const getLabel = (header) => header.querySelector('.column-header-label')

describe('PivotTable column headers above the leaf level', () => {
    it('lets a label wrap when the row has more than one line for it', () => {
        const [dataRow] = renderHeaderRows(['Alpha beta gamma delta', 'Short'])

        expect(dataRow.headers).toHaveLength(2)
        dataRow.headers.forEach((header) => {
            expect(header).toHaveStyle({
                whiteSpace: 'pre-line',
                height: `${cellSize(4)}px`,
            })
            // The label is clamped, so it can never make the row higher
            expect(getLabel(header).style.display).toBe('-webkit-box')
        })
    })

    it('keeps a label on its one line when all labels of the row fit', () => {
        const [dataRow] = renderHeaderRows(['One', 'Two'])

        dataRow.headers.forEach((header) => {
            expect(header).toHaveStyle({
                whiteSpace: 'nowrap',
                height: `${cellSize(1)}px`,
            })
            expect(getLabel(header).style.display).toBe('')
        })
    })

    it('fixes the leaf headers below the full height of the wrapped row', () => {
        const [dataRow, orgUnitRow] = renderHeaderRows(
            ['Alpha beta gamma delta', 'Short'],
            { fixColumnHeaders: true }
        )

        dataRow.headers.forEach((header) =>
            expect(header).toHaveStyle({ top: '0px' })
        )
        orgUnitRow.headers.forEach((header) =>
            expect(header).toHaveStyle({ top: `${cellSize(4)}px` })
        )
    })

    it('fixes the dimension labels at the same offsets', () => {
        const [dataRow, orgUnitRow] = renderHeaderRows(
            ['Alpha beta gamma delta', 'Short'],
            { fixColumnHeaders: true, showDimensionLabels: true }
        )

        expect(dataRow.cornerCell).toHaveStyle({ top: '0px' })
        expect(orgUnitRow.cornerCell).toHaveStyle({
            top: `${cellSize(4)}px`,
        })
    })
})
