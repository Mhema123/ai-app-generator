export const sampleConfig = {
  components: [
    {
      type: "dashboard",
      title: "Analytics Dashboard",
    },

    {
      type: "form",
      title: "Student Registration",
      fields: [
        {
          label: "Name",
          type: "text",
        },
        {
          label: "Email",
          type: "email",
        },
        {
          label: "Phone Number",
          type: "text",
        },
      ],
    },

    {
      type: "table",
      title: "Student Records",
      columns: ["Name", "Email", "Department"],
      rows: [
        ["Hema", "hema@gmail.com", "CSE"],
        ["Nivritah", "niv@gmail.com", "IT"],
        ["Rahul", "rahul@gmail.com", "ECE"],
      ],
    },
  ],
};