import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import {
  AvatarFallback,
  AvatarImage,
  AvatarProps,
} from "@radix-ui/react-avatar";
import Link from "next/link";

interface AuthorImageProps extends AvatarProps {
  src?: string;
  channelTitle: string;
  channelId: string;
  size?: number;
}

export default function AuthorImage({
  channelTitle,
  channelId,
  size,
  src,
  className,
  ...props
}: AuthorImageProps) {
  return (
    <Link href={`/channel/${channelId}`}>
      <Avatar
        className={cn("w-16 h-16", { size: `w-${size} h-${size}` }, className)}
        {...props}
      >
        <AvatarImage src={src} alt={`@${channelTitle}`} />
        <AvatarFallback className="text-white flex justify-center items-center w-full bg-purple-600 font-bold text-2xl">
          {channelTitle
            .split(" ")
            .map((v) => v[0].toUpperCase())
            .join("")}
        </AvatarFallback>
      </Avatar>
    </Link>
  );
}
