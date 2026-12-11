import ResourceEditor from './ResourceEditor';
const fields = [
    {
        "key": "title",
        "label": "Role",
        "type": "text",
        "required": true
    },
    {
        "key": "organization",
        "label": "Organization",
        "type": "text",
        "required": true
    },
    {
        "key": "startDate",
        "label": "Start date",
        "type": "text",
        "required": true
    },
    {
        "key": "endDate",
        "label": "End date / Present",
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
export default function ManageExperience() { return <ResourceEditor title="Experience" resource="experience" labelKey="title" fields={fields}/>; }
