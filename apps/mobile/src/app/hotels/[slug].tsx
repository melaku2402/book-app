import { useLocalSearchParams } from "expo-router";
import ScreenPlaceholder from "@/components/ScreenPlaceholder";

export default function HotelScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();

  return <ScreenPlaceholder title={slug ? `Hotel: ${slug}` : "Hotel details"} />;
}
