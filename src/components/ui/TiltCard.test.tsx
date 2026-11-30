import { describe, it, expect, vi, afterEach } from "vitest";
import { render, fireEvent, act } from "@testing-library/react";
import { TiltCard } from "./TiltCard";

afterEach(() => vi.restoreAllMocks());

describe("TiltCard", () => {
  it("renders children inside tilt-card", () => {
    const { container } = render(<TiltCard><span>content</span></TiltCard>);
    expect(container.querySelector(".tilt-card")).toBeInTheDocument();
    expect(container.querySelector(".tilt-card span")).toHaveTextContent("content");
  });

  it("applies custom className", () => {
    const { container } = render(<TiltCard className="my-card">test</TiltCard>);
    expect(container.querySelector(".tilt-card")?.classList.contains("my-card")).toBe(true);
  });

  it("stays flat when the pointer moves over it", async () => {
    const { container } = render(<TiltCard>test</TiltCard>);
    const card = container.querySelector(".tilt-card") as HTMLElement;

    await act(async () => {
      fireEvent.mouseMove(card, { clientX: 100, clientY: 100 });
      fireEvent.mouseLeave(card);
    });

    expect(card.style.transform).toBe("");
  });
});
