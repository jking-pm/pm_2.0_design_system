export interface IconBadgeProps {
  /** @startingPoint section="Components" subtitle="Circular icon badge for dark diagrams/flows" viewport="700x160" */
  icon: string;
  /** Function-mapped color: green = AI/monitoring, teal = data infra, blue = controls. Default: 'green' */
  color?: 'green' | 'teal' | 'blue';
  size?: number;
}
