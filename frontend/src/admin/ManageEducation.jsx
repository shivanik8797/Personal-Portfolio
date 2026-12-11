import ResourceEditor from './ResourceEditor';
const fields = [
    {
        "key": "title",
        "label": "Qualification",
        "type": "text",
        "required": true
    },
    {
        "key": "institution",
        "label": "Institution",
        "type": "text",
        "required": true
    },
    {
        "key": "startDate",
        "label": "Start date",
        "type": "text",
        "required": false
    },
    {
        "key": "endDate",
        "label": "End date",
        "type": "text",
        "required": false
    },
    {
        "key": "description",
        "label": "Description",
        "type": "textarea",
        "required": false
    }
];
export default function ManageEducation() { return <ResourceEditor title="Education" resource="education" labelKey="title" fields={fields}/>; }
