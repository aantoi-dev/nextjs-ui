import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState, type ReactNode } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { describe, expect, it, vi } from "vitest";
import {
  Button,
  EmptyState,
  formatDuration,
  MediaGrid,
  MediaTile,
  RecordingTimer,
  Sheet,
  SheetAction,
  ShutterButton,
  Toast,
  UploadList,
  VideoControls,
} from "../index";

const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 24, right: 0, bottom: 16, left: 0 },
};
const show = (ui: ReactNode) =>
  render(<SafeAreaProvider initialMetrics={metrics}>{ui}</SafeAreaProvider>);

describe("formatDuration", () => {
  it("writes minutes and seconds, hours when needed", () => {
    expect(formatDuration(5)).toBe("0:05");
    expect(formatDuration(65)).toBe("1:05");
    expect(formatDuration(3723)).toBe("1:02:03");
    expect(formatDuration(-3)).toBe("0:00");
  });
});

describe("MediaTile", () => {
  it("opens on press and shows the length of a video", async () => {
    const onPress = vi.fn();
    show(<MediaTile label="Vidéo du 16 décembre" kind="video" duration={14} onPress={onPress} />);
    await userEvent.click(screen.getByRole("button", { name: "Vidéo du 16 décembre" }));
    expect(onPress).toHaveBeenCalled();
    expect(screen.getByText("0:14")).toBeInTheDocument();
  });

  it("becomes a checkbox in selection mode", () => {
    show(<MediaTile label="Photo 2" selectable selected />);
    expect(screen.getByRole("checkbox", { name: "Photo 2" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
  });

  it("tells an upload in progress and a failed one", () => {
    show(
      <>
        <MediaTile label="Photo 1" progress={64} />
        <MediaTile label="Vidéo 2" kind="video" error="Trop lourd" errorDetail="612 Mo" />
      </>,
    );
    expect(screen.getByRole("button", { name: "Photo 1, envoi en cours, 64 %" })).toBeVisible();
    expect(screen.getByText("64 %")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Vidéo 2, échec de l'envoi : Trop lourd" }),
    ).toBeVisible();
    expect(screen.getByText("612 Mo")).toBeInTheDocument();
  });
});

describe("MediaGrid", () => {
  it("cuts each section into rows and titles it", () => {
    const items = Array.from({ length: 7 }, (_, i) => `m${i}`);
    show(
      <MediaGrid
        sections={[
          { title: "Aujourd'hui", count: "4", data: items.slice(0, 4) },
          { title: "Mardi 16 décembre", data: items.slice(4) },
        ]}
        keyExtractor={(id) => id}
        renderItem={(id) => <MediaTile label={`Photo ${id}`} />}
      />,
    );
    expect(screen.getByRole("heading", { name: "Aujourd'hui" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Mardi 16 décembre" })).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: /^Photo m/ })).toHaveLength(7);
  });
});

describe("Sheet", () => {
  function AddSheet({ onPick }: { onPick: (source: string) => void }) {
    const [open, setOpen] = useState(true);
    return (
      <Sheet
        open={open}
        onOpenChange={setOpen}
        title="Ajouter à la galerie"
        footer={
          <Button variant="secondary" onPress={() => setOpen(false)}>
            Annuler
          </Button>
        }
      >
        <SheetAction
          label="Prendre une photo"
          onPress={() => {
            onPick("camera");
            setOpen(false);
          }}
        />
        <SheetAction label="Importer un fichier" description="Depuis Fichiers" onPress={() => {}} />
      </Sheet>
    );
  }

  it("offers actions and closes", async () => {
    const onPick = vi.fn();
    show(<AddSheet onPick={onPick} />);
    expect(screen.getByRole("dialog", { name: "Ajouter à la galerie" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Importer un fichier, Depuis Fichiers" }),
    ).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Prendre une photo" }));
    expect(onPick).toHaveBeenCalledWith("camera");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("closes from the backdrop", async () => {
    const onOpenChange = vi.fn();
    show(<Sheet open onOpenChange={onOpenChange} title="Supprimer 3 médias ?" />);
    await userEvent.click(screen.getByTestId("vulcan-overlay"));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});

describe("UploadList", () => {
  it("shows progress, and lets a failed file be removed", async () => {
    const onRemove = vi.fn();
    show(
      <UploadList
        onRemove={onRemove}
        items={[
          { key: "a", name: "squat-face.mp4", size: "42 Mo", status: "done" },
          { key: "b", name: "squat-profil.mp4", status: "uploading", progress: 64 },
          { key: "c", name: "seance.mov", status: "error", error: "Trop lourd : 500 Mo maximum." },
        ]}
      />,
    );
    expect(screen.getByText("Ajouté")).toBeInTheDocument();
    expect(screen.getByRole("progressbar", { name: "Envoi de squat-profil.mp4" })).toHaveAttribute(
      "aria-valuenow",
      "64",
    );
    expect(screen.getByText("Trop lourd : 500 Mo maximum.")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Retirer seance.mov" }));
    expect(onRemove).toHaveBeenCalledWith("c");
  });
});

describe("Toast and EmptyState", () => {
  it("announces a toast and hides it after its duration", () => {
    vi.useFakeTimers();
    const onOpenChange = vi.fn();
    show(<Toast open onOpenChange={onOpenChange} message="3 médias supprimés" duration={3000} />);
    expect(screen.getByRole("status")).toHaveTextContent("3 médias supprimés");
    act(() => vi.advanceTimersByTime(3000));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    vi.useRealTimers();
  });

  it("shows a title, a text and its actions", () => {
    show(
      <EmptyState title="Ta galerie est vide" description="Filme une série.">
        <Button onPress={() => {}}>Photo ou vidéo</Button>
      </EmptyState>,
    );
    expect(screen.getByRole("heading", { name: "Ta galerie est vide" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Photo ou vidéo" })).toBeInTheDocument();
  });
});

describe("camera and video controls", () => {
  it("names the shutter by mode and shows the time recorded", () => {
    show(
      <>
        <ShutterButton mode="photo" onPress={() => {}} />
        <ShutterButton mode="recording" onPress={() => {}} />
        <RecordingTimer seconds={12} />
      </>,
    );
    expect(screen.getByRole("button", { name: "Prendre la photo" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Arrêter l'enregistrement" })).toBeInTheDocument();
    expect(screen.getByRole("timer", { name: "Enregistrement, 0:12" })).toBeInTheDocument();
  });

  it("plays, steps frame by frame and changes the speed", async () => {
    const onPlayPause = vi.fn();
    const onStep = vi.fn();
    const onRateChange = vi.fn();
    show(
      <VideoControls
        position={5}
        duration={14}
        playing={false}
        onPlayPause={onPlayPause}
        onSeek={() => {}}
        onStep={onStep}
        rate={0.5}
        onRateChange={onRateChange}
      />,
    );
    await userEvent.click(screen.getByRole("button", { name: "Lire" }));
    await userEvent.click(screen.getByRole("button", { name: "Image suivante" }));
    await userEvent.click(screen.getByRole("radio", { name: "0,25×" }));
    expect(onPlayPause).toHaveBeenCalled();
    expect(onStep).toHaveBeenCalledWith(1);
    expect(onRateChange).toHaveBeenCalledWith(0.25);
    expect(screen.getByText("0:05")).toBeInTheDocument();
    expect(screen.getByText("0:14")).toBeInTheDocument();
  });
});
