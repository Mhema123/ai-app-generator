import FormRenderer from "./FormRenderer";
import TableRenderer from "./TableRenderer";
import DashboardRenderer from "./DashboardRenderer";

type Field = {
  label: string;
  type: string;
};

type ComponentData = {
  type: string;
  title?: string;
  fields?: Field[];
};

type Props = {
  component: ComponentData;
};

export default function ComponentRenderer({
  component,
}: Props) {
  switch (component.type) {
    case "form":
      return (
        <FormRenderer
          title={component.title || "Untitled Form"}
          fields={component.fields || []}
        />
      );

    case "table":
      return (
        <TableRenderer
          title={component.title || "Untitled Table"}
        />
      );
      case "dashboard":
  return (
    <DashboardRenderer
      title={component.title || "Dashboard"}
    />
  );

    default:
      return (
        <div className="border border-red-300 bg-red-50 rounded-lg p-4">
          Unsupported Component: {component.type}
        </div>
      );
  }
}