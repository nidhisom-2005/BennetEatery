import { AnimatePresence, motion } from 'framer-motion';

export const MemeToast = ({ text }: { text: string }) => {
  return (
    <AnimatePresence>
      {text && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.25 }}
          className="meme-toast"
        >
          {text}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
