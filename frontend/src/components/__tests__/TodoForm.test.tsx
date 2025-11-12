import { render, screen, fireEvent } from "@testing-library/react";
import TodoForm from "../TodoForm";

test("adds a new todo when submitted", () => {
  const mockAddTodo = vi.fn();
  render(<TodoForm addTodo={mockAddTodo} />);

  const input = screen.getByPlaceholderText("Enter a task");
  const button = screen.getByText("Add");

  fireEvent.change(input, { target: { value: "Learn React" } });
  fireEvent.click(button);

  expect(mockAddTodo).toHaveBeenCalledWith("Learn React");
});
