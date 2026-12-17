import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta = {
  title: "Foundations/Typography",
  parameters: { layout: "padded" },
};

export default meta;
type Story = StoryObj;

/** Global styles from `@vulcan/ui/styles.css`: no class needed on headings, links or code. */
export const Overview: Story = {
  render: () => (
    <article style={{ maxWidth: "42.5rem" }}>
      <h6>Note de terrain</h6>
      <h1>Forgé dans la lave</h1>
      <h2>Les coulées refroidissent</h2>
      <h3>Basalte, scorie et pierre ponce</h3>
      <h4>Cartographier une éruption</h4>
      <h5>Température de surface</h5>
      <p>
        Le texte courant reste calme pour laisser la couleur aux actions. Un{" "}
        <a href="#releves">lien dans le texte</a> se repère sans casser le rythme de la ligne, et le{" "}
        <code>code en ligne</code> garde sa propre texture. Raccourci : <kbd>Ctrl</kbd> +{" "}
        <kbd>K</kbd>.
      </p>
      <p style={{ color: "var(--vulcan-color-fg-muted)", fontSize: "var(--vulcan-text-sm)" }}>
        Texte secondaire, légendes et métadonnées.
      </p>
      <hr />
      <pre>
        <code>{`import "@vulcan/ui/styles.css";`}</code>
      </pre>
    </article>
  ),
};

export const Headings: Story = {
  render: () => (
    <div>
      <h1>Titre 1 · Forgé dans la lave</h1>
      <h2>Titre 2 · Les coulées refroidissent</h2>
      <h3>Titre 3 · Basalte, scorie et pierre ponce</h3>
      <h4>Titre 4 · Cartographier une éruption</h4>
      <h5>Titre 5 · Température de surface</h5>
      <h6>Titre 6 · Surtitre</h6>
    </div>
  ),
};

export const Links: Story = {
  render: () => (
    <p style={{ maxWidth: "35rem" }}>
      Un <a href="#releves">lien simple</a> est stylé automatiquement. Un lien qui porte déjà une
      classe est laissé tel quel, sauf s&apos;il ajoute{" "}
      <a className="vulcan-link" href="#classe">
        la classe vulcan-link
      </a>
      .
    </p>
  ),
};
