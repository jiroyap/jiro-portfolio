import { motion, AnimatePresence } from 'framer-motion'

const ease: [number, number, number, number] = [0.76, 0, 0.24, 1]

interface Props { isLoading: boolean }

export default function Loader({ isLoading }: Props) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center"
          style={{ background: '#5D0703' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease }}
        >
          <motion.div
            className="text-center"
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.4, ease }}
          >
            {/* Logo mark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease }}
              className="flex items-center justify-center gap-3 mb-8"
            >
              <span
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.4em',
                  textTransform: 'uppercase',
                  color: '#EEDCC8',
                  fontFamily: 'Georgia, serif',
                  fontWeight: 400,
                }}
              >
                JIRO YAP
              </span>
            </motion.div>

            {/* Loading line */}
            <div
              className="w-40 h-px mx-auto overflow-hidden"
              style={{ background: 'rgba(245,240,235,0.15)' }}
            >
              <motion.div
                className="h-full"
                style={{ background: '#EEDCC8' }}
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.3, ease }}
                exit={{ opacity: 0 }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
