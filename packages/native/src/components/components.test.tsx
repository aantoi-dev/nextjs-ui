import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState, type ReactNode } from "react";
import { Text as NativeText } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { describe, expect, it, vi } from "vitest";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  Button,
  Checkbox,
  Dialog,
  EditPanel,
  Heading,
  IconButton,
  Input,
  NumberField,
  Progress,
  SegmentedControl,
  Select,
  SparkCard,
  TabBar,
  TabsList,
  TabsTrigger,
  Text,
  ThemeProvider,
  UserMenu,
  useTheme,
} from "../index";

const Dot = () => null;
const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 24, right: 0, bottom: 16, left: 0 },
};
const show = (ui: ReactNode) =>
  render(<SafeAreaProvider initialMetrics={metrics}>{ui}</SafeAreaProvider>);

describe("theme", () => {
  it("gives the colours of the chosen scheme", () => {
    const Accent = () => <NativeText>{useTheme().colors.accent}</NativeText>;
    const { rerender } = render(
      <ThemeProvider scheme="light">
        <Accent />
      </ThemeProvider>,
    );
    const light = document.body.textContent;
    rerender(
      <ThemeProvider scheme="dark">
        <Accent />
      </ThemeProvider>,
    );
    expect(document.body.textContent).not.toBe(light);
  });
});

describe("buttons", () => {
  it("reacts to a press, but not while loading", async () => {
    const onPress = vi.fn();
    const { rerender } = render(<Button onPress={onPress}>Enregistrer</Button>);
    await userEvent.click(screen.getByRole("button", { name: "Enregistrer" }));
    expect(onPress).toHaveBeenCalledTimes(1);

    rerender(
      <Button loading onPress={onPress}>
        Enregistrer
      </Button>,
    );
    const button = screen.getByRole("button", { name: /Enregistrer/ });
    expect(button).toHaveAttribute("aria-busy", "true");
    fireEvent.click(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("names an icon button", () => {
    render(<IconButton label="Changer de thème" icon={Dot} />);
    expect(screen.getByRole("button", { name: "Changer de thème" })).toBeInTheDocument();
  });
});

describe("fields", () => {
  it("names the input with its label and says the error instead of the hint", () => {
    render(<Input label="E-mail" hint="Professionnel" error="Adresse invalide" />);
    expect(screen.getByRole("textbox", { name: "E-mail" })).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Adresse invalide");
    expect(screen.queryByText("Professionnel")).not.toBeInTheDocument();
  });

  it("types in a number field whose label is hidden", async () => {
    const onChangeText = vi.fn();
    render(<NumberField label="Charge" hideLabel suffix="kg" onChangeText={onChangeText} />);
    await userEvent.type(screen.getByRole("textbox", { name: "Charge (kg)" }), "8,5");
    expect(onChangeText).toHaveBeenLastCalledWith("8,5");
    expect(screen.queryByText("Charge")).not.toBeInTheDocument();
  });

  it("ticks a checkbox", async () => {
    const onCheckedChange = vi.fn();
    render(
      <Checkbox label="Série 1" hideLabel checked={false} onCheckedChange={onCheckedChange} />,
    );
    const box = screen.getByRole("checkbox", { name: "Série 1" });
    expect(box).toHaveAttribute("aria-checked", "false");
    await userEvent.click(box);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("chooses an option in the sheet of a select", async () => {
    const onValueChange = vi.fn();
    show(
      <Select
        label="RPE"
        value=""
        placeholder="8"
        onValueChange={onValueChange}
        options={[
          { value: "8", label: "8", description: "2 reps en réserve" },
          { value: "9", label: "9" },
        ]}
      />,
    );
    await userEvent.click(screen.getByRole("combobox", { name: "RPE" }));
    await userEvent.click(screen.getByRole("radio", { name: "8, 2 reps en réserve" }));
    expect(onValueChange).toHaveBeenCalledWith("8");
    expect(screen.queryByRole("radio")).not.toBeInTheDocument();
  });

  it("does not announce the segment already chosen", async () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedControl
        label="Période"
        value="3"
        onValueChange={onValueChange}
        options={[
          { value: "3", label: "3 mois" },
          { value: "6", label: "6 mois" },
        ]}
      />,
    );
    const group = screen.getByRole("radiogroup", { name: "Période" });
    await userEvent.click(within(group).getByRole("radio", { name: "3 mois" }));
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.click(within(group).getByRole("radio", { name: "6 mois" }));
    expect(onValueChange).toHaveBeenCalledWith("6");
  });
});

describe("navigation", () => {
  it("opens one card at a time and renders only its content", async () => {
    render(
      <Accordion>
        {["Squat", "Couché"].map((name) => (
          <AccordionItem key={name} value={name}>
            <AccordionTrigger label={name}>
              <Text>{name}</Text>
            </AccordionTrigger>
            <AccordionContent>
              <Text>Contenu {name}</Text>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>,
    );
    expect(screen.queryByText(/Contenu/)).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Squat" }));
    expect(screen.getByRole("button", { name: "Squat" })).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(screen.getByRole("button", { name: "Couché" }));
    expect(screen.getByText("Contenu Couché")).toBeInTheDocument();
    expect(screen.queryByText("Contenu Squat")).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Couché" }));
    expect(screen.queryByText(/Contenu/)).not.toBeInTheDocument();
  });

  it("changes tab, in a list and in the bar", async () => {
    const onValueChange = vi.fn();
    const onPress = vi.fn();
    show(
      <>
        <TabsList label="Semaines" value="1" onValueChange={onValueChange}>
          <TabsTrigger value="1">S1</TabsTrigger>
          <TabsTrigger value="2">S2</TabsTrigger>
        </TabsList>
        <TabBar
          label="Navigation"
          items={[{ key: "home", label: "Accueil", icon: Dot, active: true, onPress }]}
        />
      </>,
    );
    expect(screen.getByRole("tab", { name: "S1" })).toHaveAttribute("aria-selected", "true");
    await userEvent.click(screen.getByRole("tab", { name: "S2" }));
    expect(onValueChange).toHaveBeenCalledWith("2");
    await userEvent.click(screen.getByRole("tab", { name: "Accueil" }));
    expect(onPress).toHaveBeenCalled();
  });

  it("closes the account menu before running the entry", async () => {
    const onSelect = vi.fn();
    show(<UserMenu user={{ name: "Ada Lovelace" }} items={[{ label: "Profil", onSelect }]} />);
    await userEvent.click(screen.getByRole("button", { name: "Menu du compte (Ada Lovelace)" }));
    await userEvent.click(screen.getByRole("menuitem", { name: "Profil" }));
    expect(onSelect).toHaveBeenCalled();
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
});

describe("display", () => {
  it("gives titles their rank", () => {
    render(<Heading level={2}>Progression</Heading>);
    expect(screen.getByRole("heading", { level: 2, name: "Progression" })).toBeInTheDocument();
  });

  it("says how far a progress bar is", () => {
    render(<Progress label="Séances" value={7} max={5} valueText="5 sur 5" />);
    const bar = screen.getByRole("progressbar", { name: "Séances" });
    expect(bar).toHaveAttribute("aria-valuenow", "5");
    expect(bar).toHaveAttribute("aria-valuetext", "5 sur 5");
  });

  it("falls back on initials", () => {
    render(<Avatar name="Ada Lovelace" />);
    expect(screen.getByRole("img", { name: "Ada Lovelace" })).toHaveTextContent("AL");
  });

  it("picks a series with its card", async () => {
    const onPress = vi.fn();
    render(<SparkCard title="Squat" value="112" values={[1, 2]} onPress={onPress} />);
    await userEvent.click(screen.getByRole("button", { name: /Squat/ }));
    expect(onPress).toHaveBeenCalled();
  });
});

describe("overlays", () => {
  it("closes a dialog with its button and with the backdrop", async () => {
    const onOpenChange = vi.fn();
    show(
      <Dialog open onOpenChange={onOpenChange} title="Supprimer ?">
        <Text>Définitif.</Text>
      </Dialog>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Fermer" }));
    await userEvent.click(screen.getByTestId("vulcan-overlay"));
    expect(onOpenChange.mock.calls).toEqual([[false], [false]]);
  });

  function Panel({ onDiscard, submitting }: { onDiscard?: () => void; submitting?: boolean }) {
    const [open, setOpen] = useState(true);
    return (
      <EditPanel
        open={open}
        onOpenChange={setOpen}
        title="Nouvelle pesée"
        dirty
        submitting={submitting}
        onDiscard={onDiscard}
        footer={(close) => (
          <Button variant="secondary" onPress={close}>
            Annuler
          </Button>
        )}
      />
    );
  }

  it("asks before losing changes", async () => {
    const onDiscard = vi.fn();
    show(<Panel onDiscard={onDiscard} />);
    await userEvent.click(screen.getByRole("button", { name: "Annuler" }));
    await userEvent.click(screen.getByRole("button", { name: "Continuer l'édition" }));
    expect(onDiscard).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Fermer" }));
    await userEvent.click(screen.getByRole("button", { name: "Quitter sans enregistrer" }));
    expect(onDiscard).toHaveBeenCalled();
  });

  it("stays open while saving", async () => {
    show(<Panel submitting />);
    await act(async () => fireEvent.click(screen.getByRole("button", { name: "Annuler" })));
    expect(screen.getByRole("button", { name: "Annuler" })).toBeInTheDocument();
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});

describe("Input", () => {
  it("shows an icon that assistive technologies skip", () => {
    const Magnifier = () => <NativeText>magnifier</NativeText>;
    show(<Input label="Search" startIcon={Magnifier} />);
    expect(screen.getByRole("textbox", { name: "Search" })).toBeInTheDocument();
    expect(screen.getByText("magnifier").closest("[aria-hidden]")).not.toBeNull();
  });
});

describe("empty texts", () => {
  it("renders nothing for them: a phone refuses a text outside <Text>", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    show(
      <Dialog open onOpenChange={() => {}} title="Delete" description="" closeLabel="Close">
        <Input label="" hint="" error="" />
      </Dialog>,
    );
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
  });
});
