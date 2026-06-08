import FormRenderer from "./FormRenderer";
import TableRenderer from "./TableRenderer";
import DashboardRenderer from "./DashboardRenderer";

export const componentRegistry = {
  form: FormRenderer,
  table: TableRenderer,
  dashboard: DashboardRenderer,
};