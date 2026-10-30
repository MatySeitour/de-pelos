import {
  ArrowUpRightIcon,
  BoneIcon,
  PawPrintIcon,
  StoreIcon,
} from "lucide-react";
import { m, useMotionValue, useSpring, useTransform } from "motion/react";
import type { PointerEvent } from "react";
import { BOOKING_WHATSAPP_URL } from "@/lib/functions";
import { Reveal } from "./reveal";

const portraitSpring = { damping: 20, stiffness: 220, mass: 0.55 };

type DogPortraitProps = {
  alt: string;
  className: string;
  delay: number;
  initialRotate: number;
  src: string;
};

function DogPortrait({ alt, className, initialRotate, src }: DogPortraitProps) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(
    useTransform(pointerY, [-0.5, 0.5], [6, -6]),
    portraitSpring,
  );
  const rotateY = useSpring(
    useTransform(pointerX, [-0.5, 0.5], [-7, 7]),
    portraitSpring,
  );

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();

    pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  };

  const resetTilt = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <m.figure
      animate={{ opacity: 1, rotate: initialRotate, scale: 1, y: 0 }}
      aria-label={`${alt}. Podés mover esta foto con el mouse.`}
      className={`group absolute m-0 cursor-grab touch-pan-y overflow-hidden rounded-[1.75rem] border-4 border-white bg-base-200 shadow-[0_18px_50px_rgba(46,27,19,0.18)] outline-none active:cursor-grabbing ${className}`}
      drag
      dragElastic={0.12}
      dragSnapToOrigin
      initial={{ opacity: 0, rotate: initialRotate * 1.8, scale: 0.82, y: 34 }}
      onPointerLeave={resetTilt}
      onPointerMove={handlePointerMove}
      onPointerUp={resetTilt}
      role="group"
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      tabIndex={0}
      transition={{
        duration: 0.72,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileFocus={{ rotate: 0, scale: 1.055, zIndex: 30 }}
      whileHover={{ rotate: 0, scale: 1.055, zIndex: 30 }}
      whileTap={{ scale: 1.025 }}
    >
      <img
        alt={alt}
        className="h-full w-full select-none object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        draggable={false}
        src={src}
      />
    </m.figure>
  );
}

function DogPortraitCollage() {
  return (
    <div className="relative h-88 w-full max-w-100 perspective:900px md:h-120 md:max-w-136">
      <div className="absolute left-[12%] top-[4%] h-32 w-28 rounded-full bg-primary/15 blur-2xl md:h-48 md:w-48" />
      <div className="absolute bottom-[4%] right-[8%] h-36 w-36 rounded-full bg-info/20 blur-2xl md:h-52 md:w-52" />

      <DogPortrait
        alt="Caniche color apricot recién peluqueado"
        className="left-[6%] top-[4%] z-10 h-42 w-34 md:left-[4%] md:top-[5%] md:h-62 md:w-48"
        delay={0.18}
        initialRotate={-6}
        src="/home/pedrito.webp"
      />

      <DogPortrait
        alt="Perro salchicha negro y marrón recién peluqueado"
        className="right-[5%] top-[21%] z-20 h-54 w-44 md:right-[3%] md:top-[18%] md:h-78 md:w-60"
        delay={0.32}
        initialRotate={4}
        src="/home/roco-javier.webp"
      />

      <DogPortrait
        alt="Perro blanco de pelo suave recién peluqueado"
        className="bottom-[1%] left-[15%] z-30 h-46 w-38 md:bottom-[2%] md:left-[16%] md:h-66 md:w-52"
        delay={0.46}
        initialRotate={-2}
        src="/home/poke.webp"
      />

      <m.div
        animate={{ opacity: 1, scale: 1, rotate: 10 }}
        className="absolute right-[3%] top-[6%] flex size-12 items-center justify-center rounded-full border border-primary/20 bg-base-100 text-primary shadow-sm md:right-[12%] md:size-16"
        initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
        transition={{ duration: 0.55, ease: "backOut" }}
      >
        <PawPrintIcon className="size-5 fill-primary/15 md:size-7" />
      </m.div>
    </div>
  );
}

export function Home() {
  return (
    <section className="w-full h-full flex pt-28 md:pt-32 pb-10 gap-4 md:flex-row flex-col max-w-7xl">
      <Reveal className="flex flex-col gap-6 w-full px-6">
        <div className="flex items-center gap-2 tracking-wider font-body font-semibold text-primary text-xs">
          <span className="h-0.5 rounded-full w-6 bg-primary " />
          MÁS DE 10 AÑOS CUIDANDO PERRITOS
        </div>

        <h1 className="font-heading text-balance text-5xl">
          Cuidado experto, con tiempo y cariño.
        </h1>

        <span className="text-neutral/70 text-balance md:flex">
          Peluqueria canina personalizada en San Antionio de Padua. Cada turno
          se adapta al ritmo y las necesidades de tu perro.
        </span>

        <div className="relative grid w-full min-w-0 grid-cols-3 gap-2 md:hidden">
          <div className="flex min-w-0 flex-col items-start text-xs text-neutral/70">
            <span className="text-2xl text-neutral font-extrabold font-heading">
              10+
            </span>
            años de experiencia
          </div>

          <div className="flex min-w-0 flex-col items-start text-xs text-neutral/70">
            <span className="text-2xl text-neutral font-extrabold font-heading">
              1 a 1
            </span>
            atención personalizada
          </div>

          <div className="flex min-w-0 flex-col items-start text-xs text-neutral/70">
            <span className="text-2xl text-neutral font-extrabold font-heading">
              7 días
            </span>
            abierto toda la semana
          </div>

          <BoneIcon className="fill-neutral/20 size-8 min-w-8 text-neutral/10 -top-16 right-4 absolute md:top-12 md:right-12" />
          <PawPrintIcon className=" size-8 min-w-8 text-neutral/10 md:hidden absolute top-24 -left-8" />
        </div>

        <div className="md:hidden flex flex-col gap-4 w-full items-center relative">
          <PawPrintIcon className=" size-8 min-w-8 text-neutral/10 hidden md:absolute top-16 -left-24" />

          <DogPortraitCollage />
        </div>

        <div className="flex items-center gap-2 relative md:flex-row flex-col">
          <a
            className="font-body md:w-fit w-full hover:bg-primary/90 transition-all cursor-pointer text-xs py-2 px-4 h-9 font-semibold bg-primary rounded-full text-white flex items-center gap-1.5 justify-center"
            href={BOOKING_WHATSAPP_URL}
            rel="noreferrer"
            target="_blank"
          >
            Reservar turno
            <ArrowUpRightIcon className="size-4 min-w-4" />
          </a>

          <a
            href="#services"
            className="font-body md:w-fit w-full text-xs py-2 px-4 h-9 font-bold border hover:bg-neutral/70 hover:text-white transition-all cursor-pointer border-neutral/70 text-neutral/70 rounded-full flex items-center gap-1.5 justify-center"
          >
            Ver servicios
          </a>

          <div className="font-body md:w-fit w-full hover:bg-info/90 transition-all cursor-pointer text-xs py-2 px-4 h-9 font-semibold bg-info rounded-full text-white flex items-center gap-1.5 justify-center">
            Ver Petshop
            <StoreIcon className="size-4 min-w-4" />
          </div>
        </div>

        <div className="md:flex hidden items-center gap-6 relative w-fit">
          <div className="flex flex-col items-start text-xs text-neutral/70">
            <span className="text-2xl text-neutral font-extrabold font-heading">
              10+
            </span>
            años de experiencia
          </div>

          <div className="flex flex-col items-start text-xs text-neutral/70">
            <span className="text-2xl text-neutral font-extrabold font-heading">
              1 a 1
            </span>
            atención personalizada
          </div>

          <div className="flex flex-col items-start text-xs text-neutral/70">
            <span className="text-2xl text-neutral font-extrabold font-heading">
              7 días
            </span>
            abierto toda la semana
          </div>

          <BoneIcon className="fill-neutral/20 size-8 min-w-8 text-neutral/10 absolute -top-12 -right-12" />
        </div>
      </Reveal>

      <Reveal
        className="md:flex hidden flex-col gap-4 w-full items-center relative"
        delay={0.12}
        direction="right"
      >
        <PawPrintIcon className=" size-8 min-w-8 text-neutral/10 absolute top-16 -left-24" />

        <DogPortraitCollage />
      </Reveal>
    </section>
  );
}
