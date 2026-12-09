import { motion } from "motion/react";
import styled from "styled-components";

const body = `var(--font-mohave), sans-serif`;

export const Backdrop = styled(motion.div)`
  position: fixed;
  inset: 0;
  z-index: 300;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(4px);

  @media (max-width: 640px) {
    padding: 0.75rem;
  }
`;

export const Modal = styled(motion.section)`
  position: relative;
  width: 100%;
  max-width: 680px;
  background: #000;
  border: 1px solid #480001;
  color: #fff;
  font-family: ${body};
`;

export const Scroll = styled.div`
  max-height: 92vh;
  max-height: 92dvh;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: thin;
  scrollbar-color: #480001 #000;
`;

export const Content = styled.div`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 3rem 3rem 2.5rem;

  @media (max-width: 640px) {
    padding: 2.5rem 1.25rem 1.5rem;
  }
`;

const Circle = styled.span`
  position: absolute;
  border-radius: 50%;
  background: rgba(72, 0, 1, 0.32);
  pointer-events: none;
  z-index: -1; /* sempre atrás do texto e dos campos */
`;

export const CircleTop = styled(Circle)`
  top: 0.75rem;
  left: 0.5rem;
  width: 170px;
  height: 170px;

  @media (max-width: 640px) {
    left: -1.5rem;
    width: 130px;
    height: 130px;
  }
`;

export const CircleBottom = styled(Circle)`
  right: -60px;
  bottom: -60px;
  width: 260px;
  height: 260px;
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: #000;
  border: 1px solid #480001;
  color: #fff;
  cursor: pointer;
  transition: background-color 0.1s ease-in-out;

  &:hover {
    background: #480001;
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.4;
  }
`;

export const Header = styled.header`
  padding-right: 2rem;
  margin-bottom: 2rem;
`;

export const Eyebrow = styled.p`
  font-size: 0.8rem;
  letter-spacing: 3px;
  text-transform: uppercase;
  color: #a0a0a0;
  margin-bottom: 0.5rem;
`;

export const Title = styled.h2`
  font-size: 2.4rem;
  font-weight: 400;
  line-height: 1.15;
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-bottom: 0.75rem;

  @media (max-width: 640px) {
    font-size: 1.8rem;
  }
`;

export const Description = styled.p`
  max-width: 480px;
  font-size: 1rem;
  line-height: 1.4;
  color: #d1d1d1;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

export const RowThree = styled(Row)`
  grid-template-columns: repeat(3, minmax(0, 1fr));

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

export const Label = styled.label`
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  min-width: 0;
  font-size: 0.8rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #d1d1d1;

  input,
  select,
  textarea {
    width: 100%;
    min-width: 0;
    height: 44px;
    padding: 0 0.8rem;
    background: #0d0d0d;
    border: 1px solid #2e2e2e;
    border-radius: 0;
    outline: none;
    color: #fff;
    color-scheme: dark;
    font-family: ${body};
    font-size: 1rem;
    letter-spacing: 0.5px;
    transition: border-color 0.15s ease-in-out;
  }

  textarea {
    height: auto;
    min-height: 90px;
    padding: 0.7rem 0.8rem;
    resize: vertical;
  }

  option {
    background: #121212;
  }

  input::placeholder,
  textarea::placeholder {
    color: #707070;
  }

  input:focus,
  select:focus,
  textarea:focus {
    border-color: #a00d12;
  }
`;

export const Honeypot = styled.label`
  position: absolute;
  left: -10000px;
  width: 1px;
  height: 1px;
  overflow: hidden;
`;

export const Consent = styled.label`
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  font-size: 0.85rem;
  line-height: 1.4;
  color: #d1d1d1;
  cursor: pointer;

  input {
    flex-shrink: 0;
    margin-top: 0.15rem;
    accent-color: #680001;
    color-scheme: dark;
  }
`;

export const ErrorMessage = styled.p`
  padding: 0.7rem 0.8rem;
  border: 1px solid #a00d12;
  background: rgba(72, 0, 1, 0.35);
  font-size: 0.9rem;
`;

export const Footer = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 1.25rem;
  border-top: 1px solid #2e2e2e;
`;

export const Hint = styled.span`
  font-size: 0.8rem;
  color: #a0a0a0;
`;

export const Button = styled.button`
  padding: 0.7rem 2.5rem;
  background: #480001;
  border: none;
  color: #fff;
  font-family: ${body};
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.1s ease-in-out;

  &:hover {
    background: #680001;
    transform: scale(1.05);
  }

  &:active {
    background: #280001;
  }

  &:disabled {
    cursor: wait;
    opacity: 0.6;
    transform: none;
  }

  @media (max-width: 640px) {
    width: 100%;
  }
`;

export const Success = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
  padding-top: 1.5rem;
  border-top: 1px solid #2e2e2e;
`;