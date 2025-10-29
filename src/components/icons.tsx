import type { SVGProps } from "react";

export function VeganIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2 22a2 2 0 1 1 4 0" />
      <path d="M6 22V2" />
      <path d="M11 4H4" />
      <path d="M11 10H4" />
      <path d="M11 16H4" />
      <path d="m16 4 3 3 3-3" />
      <path d="m16 10 3 3 3-3" />
      <path d="m16 16 3 3 3-3" />
    </svg>
  );
}

export function GlutenFreeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15.02 11.39a2.5 2.5 0 0 1 0 3.22l-4.43 4.43a2.5 2.5 0 0 1-3.22 0l-.89-.89a2.5 2.5 0 0 1 0-3.22l4.43-4.43a2.5 2.5 0 0 1 3.22 0l.89.89z" />
      <path d="m11.12 7.57 2.13-2.12a2.5 2.5 0 0 1 3.22 0l.89.89a2.5 2.5 0 0 1 0 3.22l-2.12 2.12" />
      <path d="M8.88 15.34 6.5 17.5" />
      <path d="M2 22 22 2" />
    </svg>
  );
}

export function SpicyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M14.4 11c-.5-2.6-2.5-5-5.4-5-3 0-5.5 2.2-5.5 5 0 1.7.7 3.2 2.1 4.2l.1.1 2.2-2.2.1-.1c.3-.3.7-.5 1-.5s.7.2 1 .5l-2.2 2.2.1.1c.3.3.7.5 1 .5s.7-.2 1-.5l3.8-3.8c.3-.3.5-.7.5-1z" />
      <path d="M21.2 5.8a3.5 3.5 0 1 0-5 5l-4.2 4.2c-1.1 1.1-2.7 1.8-4.5 1.8-3.9 0-7-2.9-7-6.5S6.1 4 10 4c2.8 0 5.2 1.9 6.2 4.4.4.1.8.3 1.1.6l4.2-4.2a3.5 3.5 0 0 0 0-5z" />
    </svg>
  );
}

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="M15.5 8.5c-1.5 2-1.5 4.5 0 6.5" />
      <path d="M8.5 8.5c1.5 2 1.5 4.5 0 6.5" />
    </svg>
  ),
};
