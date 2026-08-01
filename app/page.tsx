"use client"

import { motion, useTransform } from "framer-motion"
import { Atmosphere } from "@/components/atmosphere"
import { GeometricCursor } from "@/components/geometric-cursor"
import { HeaderHud } from "@/components/header-hud"
import { RadarNav } from "@/components/radar-nav"
import { SpatialProvider, useSpatial, WORLDS } from "@/components/spatial-provider"
import { VaultModal } from "@/components/vault-modal"
import { WorldFloor } from "@/components/world-floor"
import { WorldHero } from "@/components/world-hero"
import { WorldRing } from "@/components/world-ring"
import { WorldVault } from "@/components/world-vault"
import { TravelRail } from "@/components/travel-rail"

/** Depth between two neighbouring worlds, in px of Z space. */
const WORLD_GAP = 1500

/**
 * One slab of the universe. Sits at its own Z depth and is flown through
 * by the camera rather than scrolled.
 */
function WorldSlab({
  depth,
  active,
  children,
}: {
  depth: number
  active: boolean
  children: React.ReactNode
}) {
  const behind = depth < 0

  return (
    <motion.div
      aria-hidden={!active}
      className="absolute inset-0 origin-center"
      style={{ transformStyle: "preserve-3d", pointerEvents: active ? "auto" : "none" }}
      animate={{
        z: depth * WORLD_GAP,
        opacity: active ? 1 : behind ? 0 : 0.18,
        scale: active ? 1 : behind ? 1.35 : 0.9,
        filter: active ? "blur(0px)" : `blur(${behind ? 26 : 12}px)`,
      }}
      transition={{ type: "spring", stiffness: 62, damping: 20, mass: 0.9 }}
    >
      {children}
    </motion.div>
  )
}

function Universe() {
  const { index, px, py } = useSpatial()

  // The whole stage tilts a few degrees toward the cursor, so every world
  // shares one continuous parallax volume.
  const rotateY = useTransform(px, [-0.5, 0.5], [7, -7])
  const rotateX = useTransform(py, [-0.5, 0.5], [-5, 5])

  return (
    <main className="fixed inset-0 overflow-hidden bg-background">
      <Atmosphere />

      <div className="absolute inset-0" style={{ perspective: "1600px", perspectiveOrigin: "50% 50%" }}>
        <motion.div
          className="absolute inset-0"
          style={{ transformStyle: "preserve-3d", rotateX, rotateY }}
        >
          <WorldSlab depth={0 - index} active={index === 0}>
            <WorldHero active={index === 0} />
          </WorldSlab>
          <WorldSlab depth={1 - index} active={index === 1}>
            <WorldRing active={index === 1} />
          </WorldSlab>
          <WorldSlab depth={2 - index} active={index === 2}>
            <WorldFloor active={index === 2} />
          </WorldSlab>
          <WorldSlab depth={3 - index} active={index === 3}>
            <WorldVault active={index === 3} />
          </WorldSlab>
        </motion.div>
      </div>

      <HeaderHud />
      <RadarNav />
      <TravelRail />
      <VaultModal />
      <GeometricCursor />

      <h1 className="sr-only">
        RechargeTN — over the counter crypto to Tunisian dinar settlement desk
      </h1>
      <p className="sr-only">
        {`This experience is arranged as ${WORLDS.length} spatial worlds. Use the arrow keys, page keys, or the radar navigator to travel between them.`}
      </p>
    </main>
  )
}

export default function Page() {
  return (
    <SpatialProvider>
      <Universe />
    </SpatialProvider>
  )
}
