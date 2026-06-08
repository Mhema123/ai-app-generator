import { componentRegistry } from "./componentRegistry";
import ErrorCard from "./ErrorCard";
type Field = {
  label: string;
  type: string;
};

type ComponentData = {
  type: string;
  title?: string;
  fields?: Field[];
  columns?: string[];
  rows?: string[][];
};

type Props = {
  component: ComponentData;
};

export default function ComponentRenderer({
  component,
}: Props) {
  const Component =
    componentRegistry[
      component.type as keyof typeof componentRegistry
    ];

 if (!Component) {
  return (
    <ErrorCard
      message={`Unsupported Component: ${component.type}`}
    />
  );
}

  return (
    <Component
      title={component.title || "Untitled Component"}
      fields={component.fields}
      columns={component.columns}
      rows={component.rows}
    />
  );
}