import {
  m,
  type HTMLMotionProps,
  type Variants,
} from "motion/react";

const easing = [0.22, 1, 0.36, 1] as const;

const listVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.04,
      staggerChildren: 0.09,
    },
  },
};

const listItemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: easing },
  },
};

const viewport = { amount: 0.16, once: true } as const;

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  direction?: "left" | "right" | "up";
  distance?: number;
};

export function Reveal({
  delay = 0,
  direction = "up",
  distance = 24,
  ...props
}: RevealProps) {
  const offset =
    direction === "left"
      ? { x: -distance, y: 0 }
      : direction === "right"
        ? { x: distance, y: 0 }
        : { x: 0, y: distance };

  return (
    <m.div
      initial={{ opacity: 0, ...offset }}
      transition={{ delay, duration: 0.6, ease: easing }}
      viewport={viewport}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      {...props}
    />
  );
}

export function StaggerList(props: HTMLMotionProps<"ul">) {
  return (
    <m.ul
      initial="hidden"
      variants={listVariants}
      viewport={viewport}
      whileInView="visible"
      {...props}
    />
  );
}

export function StaggerOrderedList(props: HTMLMotionProps<"ol">) {
  return (
    <m.ol
      initial="hidden"
      variants={listVariants}
      viewport={viewport}
      whileInView="visible"
      {...props}
    />
  );
}

export function RevealListItem(props: HTMLMotionProps<"li">) {
  return <m.li variants={listItemVariants} {...props} />;
}
