'use client'

import { motion, AnimatePresence } from 'framer-motion'

interface LoaderProps {
  isLoading: boolean;
}

export default function Loader({ isLoading }: LoaderProps) {
  const paths = [
    "M 146.28 0.00 L 723.74 0.00 C 753.74 0.54 784.08 8.02 809.40 24.50 C 835.33 41.02 855.01 66.55 865.77 95.24 C 873.27 115.26 876.49 136.70 876.81 158.02 C 877.17 179.09 874.79 200.36 868.21 220.44 C 837.58 220.45 806.96 220.42 776.34 220.45 C 786.67 210.78 793.54 197.76 796.52 183.98 C 799.78 168.60 799.81 152.45 796.31 137.11 C 791.93 118.14 780.22 100.89 763.95 90.14 C 750.73 81.43 734.67 77.93 718.99 77.97 C 554.06 77.97 389.12 77.96 224.19 77.98 C 224.20 125.46 224.17 172.95 224.15 220.43 C 198.20 220.45 172.25 220.42 146.30 220.45 C 146.25 146.97 146.30 73.48 146.28 0.00 Z",
    "M 950.17 33.46 C 973.78 33.48 997.39 33.47 1021.00 33.47 L 1021.00 498.55 C 1005.44 498.64 989.82 493.94 977.19 484.80 C 960.95 473.34 950.10 454.12 950.17 434.07 C 950.13 390.67 950.18 347.28 950.15 303.88 C 806.51 303.46 662.87 303.02 519.23 302.57 C 519.20 281.38 519.23 260.19 519.22 239.01 C 662.86 239.01 806.51 239.05 950.15 239.08 C 950.17 170.54 950.14 102.00 950.17 33.46 Z",
    "M 0.00 33.46 C 19.51 33.42 39.13 41.08 52.75 55.17 C 63.83 66.46 70.60 82.02 70.61 97.90 C 70.65 144.96 70.60 192.02 70.63 239.09 C 214.33 239.05 358.03 239.01 501.72 239.01 C 501.70 260.20 501.74 281.38 501.71 302.57 C 358.01 303.01 214.32 303.46 70.63 303.88 C 70.61 368.76 70.63 433.65 70.62 498.53 C 47.08 498.53 23.54 498.53 0.00 498.53 L 0.00 33.46 Z",
    "M 146.28 540.00 C 146.30 466.52 146.25 393.03 146.30 319.55 C 172.25 319.58 198.20 319.55 224.15 319.57 C 224.17 367.05 224.20 414.54 224.19 462.02 C 388.80 462.03 553.40 462.02 718.00 462.03 C 730.32 462.12 742.82 460.20 754.14 455.18 C 770.08 448.19 782.86 434.91 790.47 419.38 C 798.88 402.00 800.33 381.99 797.82 363.06 C 795.62 346.75 788.49 330.85 776.34 319.55 C 806.96 319.58 837.58 319.55 868.21 319.56 C 873.75 336.46 876.32 354.23 876.77 371.98 C 877.29 393.03 875.22 414.28 869.21 434.52 C 860.45 464.05 842.56 491.07 817.84 509.62 C 791.05 530.01 757.20 539.47 723.82 540.00 L 146.28 540.00 Z"
  ]

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1 } }}
        >
          {/* Left door */}
          <motion.div
            className="absolute inset-y-0 left-0 bg-black"
            initial={{ width: '50%', borderRight: "1px solid #fff"}}
            animate={{ width: '0%', borderRight: "1px solid #000"}}
            transition={{ duration: 3, ease: 'easeInOut' }}
          />
          {/* Right door */}
          <motion.div
            className="absolute inset-y-0 right-0 bg-black"
            initial={{ width: '50%', borderLeft: "1px solid #fff" }}
            animate={{ width: '0%', borderLeft: "1px solid #000" }}
            transition={{ duration: 3, ease: 'easeInOut' }}
          />
          {/* Animated Logo */}
          <motion.svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1021 540"
            className="w-60 h-auto relative z-10"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {paths.map((d, i) => (
              <motion.path
                key={i}
                d={d}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 1.5,
                  ease: 'easeInOut',
                  delay: i * 0.3,
                  repeat: Infinity, 
                  repeatType: "loop"
                }}
              />
            ))}
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 1.5,
                delay: paths.length * 0.3 + 0.5
              }}
            >
              {paths.map((d, i) => (
                <path key={i} d={d} fill="white" />
              ))}
            </motion.g>
          </motion.svg>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
