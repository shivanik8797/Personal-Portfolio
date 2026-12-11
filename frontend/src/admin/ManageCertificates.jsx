import ResourceEditor from './ResourceEditor';
const fields = [
  { key: "type", label: "Credential type", type: "text", required: false },
  { key: "description", label: "Credential details", type: "text", required: false },
  {
    "key": "title",
    "label": "Certificate title",
    "type": "text",
    "required": true
  },
  {
    "key": "issuer",
    "label": "Issuer",
    "type": "text",
    "required": true
  },
  {
    "key": "date",
    "label": "Issue date",
    "type": "text",
    "required": false
  },
  {
    "key": "imageUrl",
    "label": "Image URL or /images path",
    "type": "text",
    "required": false
  },
  {
    "key": "credentialUrl",
    "label": "Verification URL",
    "type": "text",
    "required": false
  }
];
export default function ManageCertificates() {
  return <ResourceEditor title="Certificates" resource="certificates" labelKey="title" fields={fields} />;
}
