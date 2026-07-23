export interface EyebrowLabelProps {
  /** @startingPoint section="Components" subtitle="Eyebrow / kicker label — Michroma, tracked" viewport="700x150" */
  children: React.ReactNode;
  /** Which surface it sits on — picks mint (dark) or green-ink (light). Default: 'light' */
  tone?: 'light' | 'dark';
}
