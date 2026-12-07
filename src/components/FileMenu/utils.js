import i18n from '@dhis2/d2-i18n'
import {
    getDisplayNameByVisType,
    VIS_TYPE_AREA,
    VIS_TYPE_BAR,
    VIS_TYPE_BUBBLE,
    VIS_TYPE_COLUMN,
    VIS_TYPE_GAUGE,
    VIS_TYPE_LINE,
    VIS_TYPE_LINE_LIST,
    VIS_TYPE_PIE,
    VIS_TYPE_PIVOT_TABLE,
    VIS_TYPE_RADAR,
    VIS_TYPE_SCATTER,
    VIS_TYPE_SINGLE_VALUE,
    VIS_TYPE_STACKED_AREA,
    VIS_TYPE_STACKED_BAR,
    VIS_TYPE_STACKED_COLUMN,
    VIS_TYPE_YEAR_OVER_YEAR_COLUMN,
    VIS_TYPE_YEAR_OVER_YEAR_LINE,
} from '../../modules/visTypes.js'

export const FILE_TYPE_EVENT_REPORT = 'eventReport'
export const FILE_TYPE_VISUALIZATION = 'visualization'
export const FILE_TYPE_MAP = 'map'
export const FILE_TYPE_EVENT_VISUALIZATION = 'eventVisualization'

export const supportedFileTypes = [
    FILE_TYPE_EVENT_REPORT,
    FILE_TYPE_VISUALIZATION,
    FILE_TYPE_MAP,
    FILE_TYPE_EVENT_VISUALIZATION,
]

export const endpointFromFileType = (fileType) => `${fileType}s`

// Lower-case labels for use mid-sentence in the dialogs, e.g.
// "Delete pivot table". Built on each call so the current locale is used.
const getEventVisualizationLabels = () => ({
    [VIS_TYPE_COLUMN]: i18n.t('column chart'),
    [VIS_TYPE_STACKED_COLUMN]: i18n.t('stacked column chart'),
    [VIS_TYPE_BAR]: i18n.t('bar chart'),
    [VIS_TYPE_STACKED_BAR]: i18n.t('stacked bar chart'),
    [VIS_TYPE_LINE]: i18n.t('line chart'),
    [VIS_TYPE_LINE_LIST]: i18n.t('line list'),
    [VIS_TYPE_AREA]: i18n.t('area chart'),
    [VIS_TYPE_STACKED_AREA]: i18n.t('stacked area chart'),
    [VIS_TYPE_PIE]: i18n.t('pie chart'),
    [VIS_TYPE_RADAR]: i18n.t('radar chart'),
    [VIS_TYPE_GAUGE]: i18n.t('gauge'),
    [VIS_TYPE_YEAR_OVER_YEAR_LINE]: i18n.t('year over year line chart'),
    [VIS_TYPE_YEAR_OVER_YEAR_COLUMN]: i18n.t('year over year column chart'),
    [VIS_TYPE_SINGLE_VALUE]: i18n.t('single value'),
    [VIS_TYPE_PIVOT_TABLE]: i18n.t('pivot table'),
    [VIS_TYPE_SCATTER]: i18n.t('scatter chart'),
    [VIS_TYPE_BUBBLE]: i18n.t('bubble chart'),
})

// eventVisualization covers every EventVisualizationType, so the vis type
// decides the label. A missing vis type keeps the old "line list" label and
// an unknown one falls back to "visualization".
const labelForEventVisualization = (visType = VIS_TYPE_LINE_LIST) =>
    getEventVisualizationLabels()[visType] ?? i18n.t('visualization')

export const labelForFileType = (fileType, visType) => {
    switch (fileType) {
        case FILE_TYPE_EVENT_REPORT:
            return i18n.t('event report')
        case FILE_TYPE_EVENT_VISUALIZATION:
            return labelForEventVisualization(visType)
        case FILE_TYPE_MAP:
            return i18n.t('map')
        case FILE_TYPE_VISUALIZATION:
            return i18n.t('visualization')
        default:
            return fileType
    }
}

export const appPathFor = (fileType, id, apiVersion) => {
    switch (fileType) {
        case FILE_TYPE_VISUALIZATION:
            return `dhis-web-data-visualizer/#/${id}`
        case FILE_TYPE_MAP:
            return `dhis-web-maps/#/${id}`
        case FILE_TYPE_EVENT_VISUALIZATION:
            // VERSION-TOGGLE: remove when 42 is the lowest supported version
            return apiVersion >= 42
                ? `dhis-web-line-listing/#/${id}`
                : `api/apps/line-listing/#/${id}`
        default:
            return `${window.location.search}${window.location.hash}`
    }
}

export const preparePayloadForSaveAs = ({
    visualization,
    name,
    description,
}) => {
    delete visualization.id
    delete visualization.created
    delete visualization.createdBy
    delete visualization.user

    visualization.name =
        name ||
        visualization.name ||
        i18n.t('Untitled {{visualizationType}}, {{date}}', {
            visualizationType: getDisplayNameByVisType(visualization.type),
            date: new Date().toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'short',
                day: '2-digit',
            }),
        })

    visualization.description =
        description !== undefined ? description : visualization.description

    return visualization
}

export const preparePayloadForSave = ({ visualization, name, description }) => {
    visualization.name =
        name ||
        visualization.name ||
        i18n.t('Untitled {{visualizationType}}, {{date}}', {
            visualizationType: getDisplayNameByVisType(visualization.type),
            date: new Date().toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'short',
                day: '2-digit',
            }),
        })

    visualization.description =
        description !== undefined ? description : visualization.description

    delete visualization.displayName
    delete visualization.displayDescription

    return visualization
}
