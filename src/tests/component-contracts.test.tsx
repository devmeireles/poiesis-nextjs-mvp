import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MatchScoreBadge, ProfileCompleteness } from "@/components/atoms";
import { DestinationCard, DestinationFilterBar, TagEditorForm } from "@/components/molecules";
import { destinationTags, destinations } from "@/data/fixtures/travelbuddy-fixtures";
import type { DestinationWithTags } from "@/data/contracts/travel";

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) => (
    <a href={href} {...props}>
      {children}
    </a>
  )
}));

function destinationWithTags(): DestinationWithTags {
  const destination = destinations[0];
  return {
    ...destination,
    tags: destination.tagIds
      .map((tagId) => destinationTags.find((tag) => tag.id === tagId))
      .filter((tag): tag is (typeof destinationTags)[number] => Boolean(tag))
  };
}

describe("TravelBuddy component contracts", () => {
  it("renders a match score badge with an accessible label", () => {
    render(<MatchScoreBadge score={94} />);

    expect(screen.getByLabelText("94% match")).toBeInTheDocument();
  });

  it("renders profile completeness as a progressbar", () => {
    render(<ProfileCompleteness value={76} />);

    expect(screen.getByRole("progressbar", { name: "Profile completeness" })).toHaveAttribute("aria-valuenow", "76");
  });

  it("renders destination cards with detail navigation", () => {
    render(<DestinationCard destination={destinationWithTags()} />);

    expect(screen.getByRole("heading", { name: "Lisbon" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /details/i })).toHaveAttribute("href", "/destinations/dest-lisbon");
  });

  it("emits destination filter changes", () => {
    const onChange = vi.fn();
    render(
      <DestinationFilterBar
        filters={{}}
        tags={destinationTags}
        regions={["Western Europe"]}
        seasons={["September"]}
        onChange={onChange}
      />
    );

    fireEvent.change(screen.getByLabelText("Search"), { target: { value: "Lisbon" } });

    expect(onChange).toHaveBeenCalledWith(expect.objectContaining({ search: "Lisbon" }));
  });

  it("submits tag editor values", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<TagEditorForm onSubmit={onSubmit} />);

    await user.type(screen.getByLabelText("Name"), "Slow travel");
    await user.type(screen.getByLabelText("Description"), "Unhurried route design.");
    await user.click(screen.getByRole("button", { name: "Create tag" }));

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        name: "Slow travel",
        description: "Unhurried route design.",
        category: "interest"
      })
    );
  });
});
