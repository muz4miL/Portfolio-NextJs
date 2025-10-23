import React from "react";
import { render, screen } from "@testing-library/react";
import Navbar from "../src/app/components/Navbar";

test("renders navbar with logo", () => {
  render(<Navbar />);
  const logo = screen.getByRole("button", { name: /go to home/i });
  expect(logo).toBeInTheDocument();
});
