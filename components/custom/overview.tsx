import { motion } from "framer-motion";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TighterText } from "@/components/ui/header";

export const Overview = () => {
  return (
    <motion.div
      key="overview"
      className="max-w-[500px] mt-28 mx-4 md:mx-0"
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ delay: 0.5 }}
    >
      <Avatar className="mx-auto">
        <AvatarImage src="/bifrost-icon.svg" alt="Bifrost Logo" />
        <AvatarFallback>LC</AvatarFallback>
      </Avatar>
      <TighterText className="mt-10 text-xl font-medium">
        What do you want to do with Bifrost protocol?
      </TighterText>
    </motion.div>
  );
};
