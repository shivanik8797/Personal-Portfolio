import ResourceEditor from './ResourceEditor';
const fields = [
    {
        "key": "name",
        "label": "Skill name",
        "type": "text",
        "required": true
    },
    {
        "key": "category",
        "label": "Category",
        "type": "text",
        "required": true
    }
];
export default function ManageSkills() { return <ResourceEditor title="Skills" resource="skills" labelKey="name" fields={fields}/>; }
