import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Platform,
} from "react-native";
import { router } from "expo-router";
import { ArrowRight, Users, Heart, BookOpen, Home, Droplets } from "lucide-react-native";

const { width } = Dimensions.get("window");
const cardWidth = (width - 48 - 16) / 2;

const highlights = [
  {
    id: "h1",
    title: "Education",
    image: require("../../assets/images/education.png"),
    galleryImageId: "1",
  },
  {
    id: "h2",
    title: "Community Support",
    image: require("../../assets/images/disaster.png"),
    galleryImageId: "2",
  },
  {
    id: "h3",
    title: "Women’s Health",
    image: require("../../assets/images/womenh.png"),
    galleryImageId: "3",
  },
  {
    id: "h4",
    title: "Healthcare",
    image: require("../../assets/images/healthcare.png"),
    galleryImageId: "4",
  },
];

const programs = [
  {
    id: "1",
    title: "Education & Child Welfare",
    category: "Education",
    description: "Ensuring access to learning for orphans, farmer’s children, and differently-abled kids",
    image: require("../../assets/images/education.png"),
    icon: BookOpen,
    color: "#3498DB",
    beneficiaries: "5000+",
  },
  {
    id: "2",
    title: "Disaster Relief & Community Support",
    category: "Disaster",
    description: "Extending timely help to families in crisis with food and essential aid",
    image: require("../../assets/images/disaster.png"),
    icon: Heart,
    color: "#E74C3C",
    beneficiaries: "8000+",
  },
  {
    id: "3",
    title: "Women’s Health & Awareness",
    category: "Empowerment",
    description: "Spreading menstrual hygiene awareness and empowering young girls",
    image: require("../../assets/images/womenh.png"),
    icon: Users,
    color: "#9B59B6",
    beneficiaries: "3000+",
  },
  {
    id: "4",
    title: "Recognition & Advocacy",
    category: "Recognition",
    description: "Creating impact acknowledged by leaders and institutions",
    image: require("../../assets/images/recog.png"),
    icon: Home,
    color: "#27AE60",
    beneficiaries: "15 Villages",
  },
  {
    id: "5",
    title: "Healthcare for the Underprivileged",
    category: "Healthcare",
    description: "Working towards charitable hospitals and medical care for the needy",
    image: require("../../assets/images/healthcare.png"),
    icon: Droplets,
    color: "#00BCD4",
    beneficiaries: "10000+",
  },
];

export default function ProgramsScreen() {
  const openProgram = (id: string) => {
    router.push({ pathname: "/program/[id]", params: { id } });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Our Programs</Text>
        <Text style={styles.headerSubtitle}>
          Creating lasting impact through targeted initiatives
        </Text>
      </View>

      <View style={styles.highlightsSection}>
        <Text style={styles.sectionTitle}>Highlights</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.highlightsRow}
        >
          {highlights.map((item) => (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.9}
              style={styles.highlightCard}
              onPress={() =>
                router.push({ pathname: "/gallery", params: { imageId: item.galleryImageId } })
              }
            >
              <Image source={item.image} style={styles.highlightImage} />
              <View style={styles.highlightOverlay}>
                <Text style={styles.highlightTitle}>{item.title}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.grid}>
        {programs.map((program) => (
          <TouchableOpacity
            key={program.id}
            style={styles.card}
            activeOpacity={0.9}
            onPress={() => openProgram(program.id)}
          >
            <Image source={program.image} style={styles.cardImage} />
            <View style={styles.cardContent}>
              <View style={[styles.iconBadge, { backgroundColor: program.color + "20" }]}>
                <program.icon size={20} color={program.color} />
              </View>
              <Text style={styles.category}>{program.category}</Text>
              <Text style={styles.cardTitle}>{program.title}</Text>
              <Text style={styles.cardDescription}>{program.description}</Text>
              <View style={styles.cardFooter}>
                <Text style={styles.beneficiaries}>{program.beneficiaries}</Text>
                <ArrowRight size={16} color={program.color} />
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity 
        style={styles.galleryButton}
        onPress={() => router.push("/gallery")}
        activeOpacity={0.8}
      >
        <Text style={styles.galleryButtonText}>View Photo Gallery</Text>
        <ArrowRight size={20} color="#FFFFFF" />
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F3",
  },
  header: {
    padding: 24,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2C3E50",
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: "#7F8C8D",
  },
  highlightsSection: {
    paddingBottom: 8,
  },
  sectionTitle: {
    paddingHorizontal: 24,
    fontSize: 18,
    fontWeight: "700",
    color: "#2C3E50",
    marginBottom: 12,
  },
  highlightsRow: {
    paddingHorizontal: 24,
    paddingBottom: 8,
    gap: 12,
  },
  highlightCard: {
    width: 220,
    height: 130,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#FFFFFF",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.12,
        shadowRadius: 10,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  highlightImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  highlightOverlay: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  highlightTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 24,
    gap: 16,
  },
  card: {
    width: cardWidth,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  cardImage: {
    width: "100%",
    height: 120,
    resizeMode: "cover",
  },
  cardContent: {
    padding: 16,
  },
  iconBadge: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  category: {
    fontSize: 12,
    color: "#95A5A6",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2C3E50",
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 13,
    color: "#7F8C8D",
    lineHeight: 18,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  beneficiaries: {
    fontSize: 12,
    color: "#E67E22",
    fontWeight: "600",
  },
  galleryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E67E22",
    marginHorizontal: 24,
    marginVertical: 32,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  galleryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
