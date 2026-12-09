import { css } from "styled-components";
export const redCircle = (x: number, y: number) => css`
  position: relative;

  &::after {
    --size: clamp(140px, 15vw, 255px);
    content: "";
    position: absolute;
    left: calc(var(--size) * ${x});
    top: calc(var(--size) * ${y});
    width: var(--size);
    height: var(--size);
    border-radius: 50%;
    background: rgba(72, 0, 1, 0.32);
    pointer-events: none;
    z-index: -1;
  }

  @media (max-width: 768px) {
    &::after {
      left: -1rem;
    }
  }
`;