import { act, renderHook } from '@testing-library/react'
import {
    SORT_ORDER_ASCENDING,
    SORT_ORDER_DESCENDING,
} from '../pivotTableConstants.js'
import { useSortableColumns } from '../useSortableColumns.js'

const createEngine = () => ({ sort: jest.fn(), clearSort: jest.fn() })

const renderSortableColumns = (engine) =>
    renderHook(({ engine }) => useSortableColumns(engine), {
        initialProps: { engine },
    })

describe('useSortableColumns', () => {
    it('cycles a column through ascending, descending and unsorted', () => {
        const engine = createEngine()
        const { result } = renderSortableColumns(engine)

        act(() => result.current.onSortByColumn(2))
        expect(engine.sort).toHaveBeenLastCalledWith(2, SORT_ORDER_ASCENDING)
        expect(result.current.sortBy).toEqual({
            column: 2,
            order: SORT_ORDER_ASCENDING,
        })

        act(() => result.current.onSortByColumn(2))
        expect(engine.sort).toHaveBeenLastCalledWith(2, SORT_ORDER_DESCENDING)
        expect(result.current.sortBy).toEqual({
            column: 2,
            order: SORT_ORDER_DESCENDING,
        })

        act(() => result.current.onSortByColumn(2))
        expect(engine.clearSort).toHaveBeenCalledTimes(1)
        expect(result.current.sortBy).toBeNull()
    })

    /* A new engine is built from fresh data and starts unsorted, so a sort
     * icon left over from the previous engine would claim a sort that is not
     * there (DHIS2-22626). */
    it('resets the sort when the engine is replaced', () => {
        const engine = createEngine()
        const { result, rerender } = renderSortableColumns(engine)

        act(() => result.current.onSortByColumn(2))
        expect(result.current.sortBy).not.toBeNull()

        const newEngine = createEngine()
        rerender({ engine: newEngine })
        expect(result.current.sortBy).toBeNull()

        act(() => result.current.onSortByColumn(2))
        expect(newEngine.sort).toHaveBeenLastCalledWith(2, SORT_ORDER_ASCENDING)
        expect(result.current.sortBy).toEqual({
            column: 2,
            order: SORT_ORDER_ASCENDING,
        })
    })
})
