"use client";

import React, { useEffect, useState, ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
}

const Container = ({ children }: ContainerProps) => {
  const [headerHeight, setHeaderHeight] = useState(0);

  useEffect(() => {
    const header = document.getElementById("main-header");
    const updateHeight = () => {
      if (header) setHeaderHeight(header.clientHeight);
    };
    updateHeight();
    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  return (
    <section
      className="w-full overflow-x-hidden max-w-screen overflow-y-auto"
      // style={{ marginTop: headerHeight }}
    >
      {children}
    </section>
  );
};

export default Container;
