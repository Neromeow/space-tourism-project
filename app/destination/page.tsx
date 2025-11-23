"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./style.destination.module.css";
import { destinations } from "./data";

export default function DestinationPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = destinations[activeIndex];

  return (
    <main className={styles.page}>
      {/* TOP BAR */}
      <div className={styles.topBar}>
        <span className={styles.index}>01</span>
        <h2 className={styles.heading}>PICK YOUR DESTINATION</h2>
      </div>

      {/* MAIN CONTENT */}
      <div className={styles.container}>
        
        {/* LEFT - IMAGE */}
        <div className={styles.left}>
          <Image
            src={active.images.png}
            alt={active.name}
            width={480}
            height={480}
            className={styles.planetImg}
          />
        </div>

        {/* RIGHT - CONTENT */}
        <div className={styles.right}>
          {/* TABS */}
          <nav className={styles.tabs} aria-label="Destination tabs">
            {destinations.map((planet, index) => (
              <button
                key={planet.name}
                className={`${styles.tab} ${
                  index === activeIndex ? styles.activeTab : ""
                }`}
                onClick={() => setActiveIndex(index)}
              >
                {planet.name.toUpperCase()}
              </button>
            ))}
          </nav>

          <div key={active.name} className={styles.contentFade}>
            <h1 className={styles.title}>{active.name.toUpperCase()}</h1>

            <p className={styles.description}>{active.description}</p>

            <hr className={styles.divider} />

            <div className={styles.stats}>
              <div className={styles.stat}>
                <div className={styles.statLabel}>AVG. DISTANCE</div>
                <div className={styles.statValue}>{active.distance}</div>
              </div>

              <div className={styles.stat}>
                <div className={styles.statLabel}>EST. TRAVEL TIME</div>
                <div className={styles.statValue}>{active.travel}</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
