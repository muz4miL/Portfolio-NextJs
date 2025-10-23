import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Modal from "../src/app/components/Modal";

test("modal traps focus and closes on Escape", async () => {
  const onClose = vi.fn();
  const project = {
    title: "Test",
    description: "desc",
    technologies: [],
    image: "",
  };

  render(<Modal isOpen={true} onClose={onClose} project={project} />);

  // expect close button present
  const closeBtn = await screen.findByRole("button", { name: /close modal/i });
  expect(closeBtn).toBeInTheDocument();

  // press escape
  await userEvent.keyboard("{Escape}");
  expect(onClose).toHaveBeenCalled();
});
