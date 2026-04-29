import React, { useEffect, useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  Animated,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { ArrowRight, BookOpen, Heart, Users, Award, Activity } from "lucide-react-native";
import { router } from "expo-router";
import EducationImg from "../../assets/images/education.png";
import DisasterImg from "../../assets/images/disaster.png";
import WomenhImg from "../../assets/images/womenh.png";
import RecogImg from "../../assets/images/recog.png";
import HealthcareImg from "../../assets/images/healthcare.png";



const { width } = Dimensions.get("window");
const initiativeImageHeight = Math.max(
  180,
  Math.min(220, Math.round(width * 0.56))
);

const initiatives = [
  {
    id: "1",
    title: "Education & Child Welfare",
    description: "Ensuring access to learning for orphans, farmer’s children, and differently-abled kids",
    image: EducationImg,
    icon: BookOpen,
    color: "#3498DB",
  },
  {
    id: "2",
    title: "Disaster Relief & Community Support",
    description: "Extending timely help to families in crisis with food and essential aid",
    image: DisasterImg,
    icon: Users,
    color: "#27AE60",
  },
  {
    id: "3",
    title: "Women’s Health & Awareness",
    description: "Spreading menstrual hygiene awareness and empowering young girls",
    image: WomenhImg,
    icon: Heart,
    color: "#E74C3C",
  },
  {
    id: "4",
    title: "Recognition & Advocacy",
    description: "Creating impact acknowledged by leaders and institutions",
    image: RecogImg,
    icon: Award,
    color: "#F1C40F",
  },
  {
    id: "5",
    title: "Healthcare for the Underprivileged",
    description: "Working towards charitable hospitals and medical care for the needy",
    image: HealthcareImg,
    icon: Activity,
    color: "#8E44AD",
  },
];


export default function HomeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const openProgram = (id: string) => {
    router.push({ pathname: "/program/[id]", params: { id } });
  };

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Hero Section */}
      <View style={styles.heroContainer}>
        <Image
          source={require('../../assets/images/main.png')}
          style={styles.heroImage}
        />
        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.7)"]}
          style={styles.heroGradient}
        >
          <Animated.View 
            style={[
              styles.heroContent,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={styles.ngoName}>Yatharth Welfare Foundation</Text>
            <Text style={styles.tagline}>Service to humanity is the highest form of service</Text>
            <Text style={styles.mission}>
              We believe in creating lasting change through education, healthcare, and community development. Together, we can build a world where everyone has the opportunity to thrive.
            </Text>
            <TouchableOpacity 
              style={styles.learnMoreButton}
              onPress={() => router.push("/about")}
              activeOpacity={0.8}
            >
              <Text style={styles.learnMoreText}>Learn More</Text>
              <ArrowRight size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </Animated.View>
        </LinearGradient>
      </View>

      {/* Key Initiatives */}
      <View style={styles.initiativesSection}>
        <Text style={styles.sectionTitle}>Our Key Initiatives</Text>
        <Text style={styles.sectionSubtitle}>Making a difference in communities</Text>
        
        {initiatives.map((initiative, index) => (
          <Animated.View
            key={initiative.id}
            style={[
              styles.initiativeCard,
              {
                opacity: fadeAnim,
                transform: [
                  {
                    translateY: slideAnim,
                  },
                ],
              },
            ]}
          >
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => openProgram(initiative.id)}
            >
              <View style={styles.initiativeImageWrap}>
                <Image source={initiative.image} style={styles.initiativeImage} />
              </View>
              <View style={styles.initiativeContent}>
                <View style={[styles.iconContainer, { backgroundColor: initiative.color + "20" }]}>
                  <initiative.icon size={24} color={initiative.color} />
                </View>
                <Text style={styles.initiativeTitle}>{initiative.title}</Text>
                <Text style={styles.initiativeDescription}>{initiative.description}</Text>
                <TouchableOpacity style={styles.readMoreButton}
                onPress={() => openProgram(initiative.id)}
                >
                  <Text style={[styles.readMoreText, { color: initiative.color }]}>Read More</Text>
                  <ArrowRight size={16} color={initiative.color} />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          </Animated.View>
        ))}
      </View>

      {/* Call to Action */}
      <View style={styles.ctaSection}>
        <LinearGradient
          colors={["#E67E22", "#D35400"]}
          style={styles.ctaGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text style={styles.ctaTitle}>Join Us in Making a Difference</Text>
          <Text style={styles.ctaText}>
            Every contribution, big or small, helps us create positive change
          </Text>
          <TouchableOpacity 
            style={styles.ctaButton}
            onPress={() => router.push("/contact")}
            activeOpacity={0.8}
          >
            <Text style={styles.ctaButtonText}>Get Involved</Text>
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F3",
  },
  contentContainer: {
    paddingBottom: 100,
  },
  heroContainer: {
    height: 500,
    position: "relative",
  },
  heroImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  heroGradient: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 350,
    justifyContent: "flex-end",
  },
  heroContent: {
    padding: 24,
    paddingBottom: 40,
  },
  ngoName: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 8,
  },
  tagline: {
    fontSize: 18,
    color: "#FFFFFF",
    marginBottom: 16,
    opacity: 0.95,
  },
  mission: {
    fontSize: 15,
    color: "#FFFFFF",
    lineHeight: 22,
    marginBottom: 24,
    opacity: 0.9,
  },
  learnMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#E67E22",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 25,
    alignSelf: "flex-start",
    gap: 8,
  },
  learnMoreText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  initiativesSection: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2C3E50",
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: "#7F8C8D",
    marginBottom: 24,
  },
  initiativeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    marginBottom: 20,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  initiativeImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  initiativeImageWrap: {
    width: "100%",
    height: initiativeImageHeight,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    overflow: "hidden",
    backgroundColor: "#F2F2F2",
  },
  initiativeContent: {
    padding: 20,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  initiativeTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#2C3E50",
    marginBottom: 8,
  },
  initiativeDescription: {
    fontSize: 15,
    color: "#7F8C8D",
    lineHeight: 22,
    marginBottom: 16,
  },
  readMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  readMoreText: {
    fontSize: 15,
    fontWeight: "600",
  },
  ctaSection: {
    margin: 24,
    marginTop: 8,
    borderRadius: 20,
    overflow: "hidden",
  },
  ctaGradient: {
    padding: 32,
    alignItems: "center",
  },
  ctaTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 12,
    textAlign: "center",
  },
  ctaText: {
    fontSize: 16,
    color: "#FFFFFF",
    opacity: 0.95,
    marginBottom: 24,
    textAlign: "center",
  },
  ctaButton: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 25,
  },
  ctaButtonText: {
    color: "#E67E22",
    fontSize: 16,
    fontWeight: "600",
  },
});
