import ResourceEditor from './ResourceEditor';
const fields = [
  { key: "ownership", label: "Project ownership", type: "text", required: false },
  { key: "displayOrder", label: "Display order (1, 2, 3...)", type: "text", required: false },
  { key: "screenshots", label: "Screenshot paths (comma-separated)", type: "array", required: false },
  {
    "key": "title",
    "label": "Project title",
    "type": "text",
    "required": true
  },
  {
    "key": "slug",
    "label": "URL slug",
    "type": "text",
    "required": true
  },
  {
    "key": "description",
    "label": "Description",
    "type": "textarea",
    "required": true
  },
  {
    "key": "category",
    "label": "Category",
    "type": "text",
    "required": true
  },
  {
    "key": "technologies",
    "label": "Technologies",
    "type": "array",
    "required": false
  },
  {
    "key": "githubUrl",
    "label": "GitHub URL",
    "type": "text",
    "required": false
  },
  {
    "key": "liveUrl",
    "label": "Live URL",
    "type": "text",
    "required": false
  },
  {
    "key": "imageUrl",
    "label": "Screenshot URL or /images path",
    "type": "text",
    "required": false
  },
  {
    "key": "featured",
    "label": "Featured",
    "type": "checkbox",
    "required": false
  },
  {
    "key": "problem",
    "label": "Problem",
    "type": "textarea",
    "required": false
  },
  {
    "key": "solution",
    "label": "Solution",
    "type": "textarea",
    "required": false
  },
  {
    "key": "contribution",
    "label": "My contribution",
    "type": "textarea",
    "required": false
  },
  {
    "key": "architecture",
    "label": "Architecture",
    "type": "textarea",
    "required": false
  },
  {
    "key": "outcome",
    "label": "Outcome",
    "type": "textarea",
    "required": false
  }
];
export default function ManageProjects() {
  return <ResourceEditor title="Projects" resource="projects" labelKey="title" fields={fields} />;
}
