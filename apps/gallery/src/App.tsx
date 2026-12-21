import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  Badge,
  Button,
  Callout,
  ChartCard,
  ChartLegend,
  Checkbox,
  Delta,
  Dialog,
  DialogFooter,
  EditPanel,
  Heading,
  HeroBanner,
  HeroBannerChip,
  IconButton,
  Input,
  LineChart,
  Navbar,
  NumberField,
  Progress,
  SegmentedControl,
  Select,
  SparkCard,
  StackedBarChart,
  StatTile,
  TabBar,
  TabsList,
  TabsTrigger,
  Text,
  ThemeProvider,
  tokens,
  UserMenu,
  useTheme,
  type ColorScheme,
  type IconComponent,
} from "@vulcan/native";
import { useState, type ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";

const icon = (d: string): IconComponent =>
  function Icon({ size = 24, color }) {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <Path d={d} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      </Svg>
    );
  };
const Home = icon("M3 11l9-8 9 8v10h-6v-6H9v6H3z");
const List = icon("M4 6h16M4 12h16M4 18h16");
const Bar = icon("M6 5v14M18 5v14M6 12h12M3 8v8M21 8v8");
const Moon = icon("M21 13a9 9 0 1 1-10-10 7 7 0 0 0 10 10z");

const WEEKS = ["13 oct.", "20 oct.", "27 oct.", "3 nov.", "10 nov.", "17 nov.", "24 nov."];
const OPTIONS = ["6", "7", "8", "9", "10"].map((value) => ({
  value,
  label: value,
  description: `${10 - Number(value)} reps en réserve`,
}));

/** `?theme=dark` and `?tab=charts|forms|overlays` open the gallery on a given view. */
const query = new URLSearchParams(window.location.search);

export function App() {
  const [scheme, setScheme] = useState<ColorScheme>(
    query.get("theme") === "dark" ? "dark" : "light",
  );
  return (
    <SafeAreaProvider>
      <ThemeProvider scheme={scheme}>
        <Gallery onToggle={() => setScheme(scheme === "dark" ? "light" : "dark")} />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const TABS = [
  { key: "display", label: "Affichage", icon: Home, view: <Display /> },
  { key: "forms", label: "Formulaires", icon: List, view: <Forms /> },
  { key: "charts", label: "Graphiques", icon: Bar, view: <Charts /> },
];

function Gallery({ onToggle }: { onToggle: () => void }) {
  const { colors } = useTheme();
  const [tab, setTab] = useState(query.get("tab") ?? "display");
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <Navbar
        logo={<Heading level={4}>Vulcan</Heading>}
        profile={
          <>
            <IconButton label="Changer de thème" icon={Moon} onPress={onToggle} />
            <UserMenu
              user={{ name: "Ada Lovelace", email: "ada@example.com" }}
              items={[
                { label: "Profil", icon: Home, onSelect: () => {} },
                {
                  label: "Se déconnecter",
                  variant: "danger",
                  separatorBefore: true,
                  onSelect: () => {},
                },
              ]}
            />
          </>
        }
      />
      <ScrollView style={{ flex: 1 }}>{TABS.find(({ key }) => key === tab)?.view}</ScrollView>
      <TabBar
        label="Navigation principale"
        items={TABS.map(({ key, label, icon: tabIcon }) => ({
          key,
          label,
          icon: tabIcon,
          active: key === tab,
          onPress: () => setTab(key),
        }))}
      />
    </View>
  );
}

function Stack({ children }: { children: ReactNode }) {
  return <View style={{ gap: tokens.space[4], padding: tokens.space[4] }}>{children}</View>;
}

function Row({ children }: { children: ReactNode }) {
  return (
    <View
      style={{ flexDirection: "row", flexWrap: "wrap", alignItems: "center", gap: tokens.space[2] }}
    >
      {children}
    </View>
  );
}

function Display() {
  const [week, setWeek] = useState("2");
  return (
    <>
      <HeroBanner
        eyebrow="Programme force"
        title="Force 5×5"
        description="Quatre semaines pour progresser sur les trois mouvements."
        meta={
          <>
            <HeroBannerChip>4 semaines</HeroBannerChip>
            <HeroBannerChip icon={Bar}>3 séances</HeroBannerChip>
          </>
        }
        previous={<IconButton variant="overlay" label="Précédent" icon={Home} />}
        next={<IconButton variant="overlay" label="Suivant" icon={List} />}
        aside={
          <>
            <Progress label="Séances validées" value={2} max={5} valueText="2 sur 5" />
            <Button fullWidth>Reprendre la séance</Button>
          </>
        }
      />
      <TabsList label="Semaines" value={week} onValueChange={setWeek}>
        {["1", "2", "3", "4", "5", "6"].map((n) => (
          <TabsTrigger key={n} value={n}>
            {`Semaine ${n}`}
          </TabsTrigger>
        ))}
      </TabsList>
      <Stack>
        <Heading level={6}>Titres</Heading>
        {([1, 2, 3, 4, 5] as const).map((level) => (
          <Heading key={level} level={level}>
            Titre {level}
          </Heading>
        ))}
        <Row>
          <Button>Enregistrer</Button>
          <Button variant="secondary">Annuler</Button>
          <Button variant="ghost">Plus tard</Button>
          <Button variant="danger">Supprimer</Button>
          <Button loading>Enregistrer</Button>
          <Button disabled>Indisponible</Button>
        </Row>
        <Row>
          <Badge>Neutre</Badge>
          <Badge variant="accent">En cours</Badge>
          <Badge variant="success" dot>
            Terminé
          </Badge>
          <Badge variant="danger">Refusé</Badge>
          <Badge variant="outline">Contour</Badge>
          <Avatar name="Ada Lovelace" size="lg" />
        </Row>
        {(["info", "success", "warning", "danger"] as const).map((tone) => (
          <Callout key={tone} tone={tone} title="À noter.">
            Un message court, avec son icône.
          </Callout>
        ))}
        <Accordion defaultValue="a">
          <AccordionItem value="a">
            <AccordionTrigger end={<Badge variant="success">4 / 4</Badge>}>
              <Text weight="semibold">Développé couché</Text>
              <Text size="sm" tone="muted">
                Pectoraux
              </Text>
            </AccordionTrigger>
            <AccordionContent>
              <Stack>
                <Text tone="muted">Le contenu de la carte.</Text>
              </Stack>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="b">
            <AccordionTrigger end={<Badge>0 / 3</Badge>}>
              <Text weight="semibold">Squat</Text>
            </AccordionTrigger>
            <AccordionContent>
              <Stack>
                <Text>Une seule carte ouverte à la fois.</Text>
              </Stack>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </Stack>
    </>
  );
}

function Forms() {
  const [period, setPeriod] = useState("3");
  const [rpe, setRpe] = useState("");
  const [done, setDone] = useState(true);
  const [name, setName] = useState("");
  const [open, setOpen] = useState(query.get("open") ?? "");
  return (
    <Stack>
      <Input label="Nom" required value={name} onChangeText={setName} hint="Tel qu'affiché." />
      <Input label="E-mail" error="Adresse invalide" defaultValue="ada" inputMode="email" />
      <Input label="Désactivé" disabled defaultValue="Valeur" />
      <Row>
        <NumberField label="Charge" suffix="kg" placeholder="80" style={{ width: 110 }} size="lg" />
        <NumberField label="Reps" placeholder="5" style={{ width: 80 }} size="lg" />
        <Select
          label="RPE"
          menuTitle="Effort perçu"
          menuHint="cible 8"
          options={OPTIONS}
          value={rpe}
          onValueChange={setRpe}
          placeholder="8"
          mono
          size="lg"
          style={{ width: 80 }}
        />
      </Row>
      <Checkbox label="J'ai 18 ans ou plus" checked={done} onCheckedChange={setDone} />
      <Checkbox
        label="Série 1 faite"
        hideLabel
        shape="round"
        size="lg"
        checked={done}
        onCheckedChange={setDone}
      />
      <SegmentedControl
        label="Période"
        hideLabel
        fullWidth
        value={period}
        onValueChange={setPeriod}
        options={[
          { value: "1", label: "1 mois" },
          { value: "3", label: "3 mois" },
          { value: "6", label: "6 mois" },
          { value: "12", label: "1 an" },
        ]}
      />
      <Button variant="secondary" onPress={() => setOpen("dialog")}>
        Ouvrir une boîte de dialogue
      </Button>
      <Button variant="secondary" onPress={() => setOpen("panel")}>
        Ouvrir un panneau
      </Button>
      <Dialog
        open={open === "dialog"}
        onOpenChange={() => setOpen("")}
        title="Supprimer la pesée ?"
        description="Cette action est définitive."
        size="sm"
      >
        <DialogFooter>
          <Button variant="secondary" onPress={() => setOpen("")}>
            Annuler
          </Button>
          <Button variant="danger" onPress={() => setOpen("")}>
            Supprimer
          </Button>
        </DialogFooter>
      </Dialog>
      <EditPanel
        open={open === "panel"}
        onOpenChange={() => setOpen("")}
        eyebrow="Profil"
        title="Nouvelle pesée"
        dirty={name !== ""}
        onDiscard={() => setName("")}
        footer={(close) => (
          <>
            <Button variant="secondary" style={{ flex: 1, minHeight: 44 }} onPress={close}>
              Annuler
            </Button>
            <Button style={{ flex: 1, minHeight: 44 }} onPress={() => setOpen("")}>
              Enregistrer
            </Button>
          </>
        )}
      >
        <Input label="Nom" value={name} onChangeText={setName} />
      </EditPanel>
    </Stack>
  );
}

function Charts() {
  const { chart } = useTheme();
  const [lift, setLift] = useState("Squat");
  return (
    <Stack>
      <View style={{ flexDirection: "row", gap: tokens.space[3] }}>
        <StatTile
          style={{ flex: 1 }}
          icon={Bar}
          label="Tonnage soulevé"
          value="158"
          unit="t"
          delta={<Delta value="+12 %" trend="up" sentiment="positive" note="vs 3 mois" />}
        />
        <StatTile style={{ flex: 1 }} label="Séances" value="31" delta={<Delta value="0" />} />
      </View>
      {["Squat", "Couché"].map((title) => (
        <SparkCard
          key={title}
          title={title}
          value="112,5"
          unit="kg"
          values={[95, 97.5, 100, 100, 105, 110, 112.5]}
          delta={<Delta value="+15 kg" trend="up" sentiment="positive" />}
          selected={lift === title}
          onPress={() => setLift(title)}
        />
      ))}
      <ChartCard
        title="1RM estimé"
        description="Meilleure série de chaque semaine"
        actions={
          <ChartLegend
            items={[
              { label: "1RM", color: chart.line, shape: "line" },
              { label: "Record", shape: "diamond" },
              { label: "Limite", shape: "dashed" },
            ]}
          />
        }
        footer={<Callout tone="success">Un record cette semaine.</Callout>}
      >
        <LineChart
          label="1RM estimé du squat par semaine"
          unit="kg"
          height={260}
          endLabel={{ caption: "Record" }}
          references={[{ value: 98, label: "Limite" }]}
          band={{ from: 95, to: 97 }}
          data={[95, 97.5, 100, 99, 105, 110, 112.5].map((value, i) => ({
            label: WEEKS[i] ?? "",
            value,
            tone: i === 6 ? "highlight" : i === 3 ? "warning" : "default",
          }))}
        />
      </ChartCard>
      <ChartCard
        title="Tonnage par semaine"
        actions={<ChartLegend items={[{ label: "Jambes" }, { label: "Dos" }, { label: "Bras" }]} />}
      >
        <StackedBarChart
          label="Tonnage par semaine"
          unit="t"
          categories={WEEKS.map((label) => ({ label, title: `Semaine du ${label}` }))}
          series={[
            { name: "Jambes", values: [4, 5, 5.5, 5, 6, 6.5, 6] },
            { name: "Dos", values: [3, 3, 3.5, 4, 4, 0, 4.5] },
            { name: "Bras", values: [1, 1.5, 1, 1.5, 2, 2, 2] },
          ]}
          tooltipFooter={() => "RPE moyen 7,5"}
        />
      </ChartCard>
    </Stack>
  );
}
