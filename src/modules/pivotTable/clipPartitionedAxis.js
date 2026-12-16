export const clipPartitionedAxis = ({
    partitionSize,
    partitions,
    axisMap,
    widthMap,
    viewportWidth,
    viewportPosition,
    totalWidth,
}) => {
    const partition = Math.floor(viewportPosition / partitionSize)

    // Empty axis (no rows/columns to render, e.g. a degenerate matrix where a
    // dimension has no members). Render nothing instead of falling back to a
    // phantom index 0 that isn't present in the axis map.
    if (partitions.length === 0) {
        return {
            indices: [],
            pre: 0,
            post: 0,
        }
    }

    if (partitions[partition] === undefined) {
        return {
            indices: [0],
            pre: 0,
            post: 0,
        }
    }

    let start = partitions[partition] - partitions[0]
    while (
        start < axisMap.length &&
        widthMap[axisMap[start]].pre < viewportPosition
    ) {
        ++start
    }
    start = start === 0 ? start : start - 1
    const pre = widthMap[axisMap[start]].pre
    const indices = []
    let end = start
    while (
        end < axisMap.length &&
        widthMap[axisMap[end]].pre < viewportPosition + viewportWidth
    ) {
        indices.push(end)
        ++end
    }
    end = end === 0 ? end : end - 1
    // With nothing in view (e.g. headers that leave no room in the viewport)
    // all that is not before the viewport comes after it
    const post = indices.length
        ? totalWidth -
          (widthMap[axisMap[end]].pre + widthMap[axisMap[end]].size)
        : totalWidth - pre

    return {
        indices,
        pre,
        post,
    }
}
