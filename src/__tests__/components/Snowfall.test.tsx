import { render } from "@testing-library/react";
import Snowfall from "@/components/Snowfall";

describe("Snowfall", () => {
  it("renders decorative snowflakes hidden from assistive tech", () => {
    const { container } = render(<Snowfall count={12} />);
    const wrapper = container.querySelector(".snowfall");
    expect(wrapper).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelectorAll(".snowflake")).toHaveLength(12);
  });
});
