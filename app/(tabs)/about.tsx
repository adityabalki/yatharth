import React, { useRef, useEffect } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  Animated,
  Platform,
} from "react-native";
import { Award, Target, Eye } from "lucide-react-native";

const milestones = [
  { year: "2017", event: "Foundation established with a vision to serve" },
  { year: "2018", event: "Distribution of free educational kits to children in Walmiki Bal Sadan" },
  { year: "2020", event: "Relief work during COVID-19 pandemic, supported 4,500+ families with free food kits" },
  { year: "2022", event: "Launched Menstrual Hygiene Awareness Campaign in rural & tribal areas, reaching thousands of women and girls" },
  { year: "2023", event: "Honored at Raj Bhavan, Nagpur by Governor Shri Bhagat Singh Koshyari for social initiatives and campaign booklet release" },
  { year: "2024", event: "Took complete educational responsibility of 475 children from farmer's families in rural Maharashtra by providing notebooks, books, and stationery" },
  { year: "2025", event: "Vision set for future, Establishment of charitable hospitals for the underprivileged and educational empowerment for orphans & differently-abled children" },
];

export default function AboutScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Founder Section */}
      <Animated.View style={[styles.founderSection, { opacity: fadeAnim }]}>
        <Image
          source={require('../../assets/images/founder.png')}
          style={styles.founderImage}
        />
        <Text style={styles.founderName}>Dr. Pranay Chandekar</Text>
        <Text style={styles.founderTitle}>Founder</Text>
        <Text style={styles.founderStory}>
        “Service to humanity is the highest form of service.”
        With this belief, Yatharth Welfare Foundation, Nagpur was established with a vision to bring hope, dignity, and opportunity to the underprivileged.

        </Text>
      </Animated.View>

      {/* Vision & Mission */}
      <View style={styles.visionMissionSection}>
        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <Eye size={28} color="#3498DB" />
          </View>
          <Text style={styles.cardTitle}>Our Vision</Text>
          <Text style={styles.cardText}>
          We envision a world where every child has the opportunity to learn, thrive, and lead a healthy, fulfilling life. A society where poverty and lack of resources do not limit potential, and every individual can contribute meaningfully to their community.
          </Text>
        </View>

        <View style={styles.card}>
          <View style={styles.iconContainer}>
            <Target size={28} color="#E67E22" />
          </View>
          <Text style={styles.cardTitle}>Our Mission</Text>
          <Text style={styles.cardText}>
          Our mission is to empower underprivileged children and communities by providing access to quality education and essential healthcare. We strive to create environments where children can learn, grow, and dream without barriers. Through innovative programs, community partnerships, and direct intervention, we ensure that healthcare and educational resources reach even the most remote and underserved areas. Our aim is not just to provide support but to build resilience, confidence, and self-reliance among those we serve.
          </Text>
        </View>
      </View>

      {/* Values */}
      <View style={styles.valuesSection}>
        <Text style={styles.sectionTitle}>Our Core Values</Text>
        <View style={styles.valuesList}>
          <View style={styles.valueItem}>
            <View style={styles.valueDot} />
            <Text style={styles.valueText}>Compassion – We care deeply for the underprivileged and act with empathy in everything we do.</Text>
          </View>
          <View style={styles.valueItem}>
            <View style={styles.valueDot} />
            <Text style={styles.valueText}>Education for All – Every child has the right to learn, grow, and shine, regardless of their background.</Text>
          </View>
          <View style={styles.valueItem}>
            <View style={styles.valueDot} />
            <Text style={styles.valueText}>Health and Wellbeing – We strive to ensure access to basic healthcare and hygiene for those in need.</Text>
          </View>
          <View style={styles.valueItem}>
            <View style={styles.valueDot} />
            <Text style={styles.valueText}>Integrity – We act transparently, responsibly, and sincerely in all our initiatives.</Text>
          </View>
          <View style={styles.valueItem}>
            <View style={styles.valueDot} />
            <Text style={styles.valueText}>Empowerment – We aim to equip communities with knowledge and resources to build better futures.</Text>
          </View>
        </View>
      </View>

      {/* Timeline */}
      <View style={styles.timelineSection}>
        <Text style={styles.sectionTitle}>Our Journey</Text>
        <View style={styles.timeline}>
          {milestones.map((milestone, index) => (
            <View key={index} style={styles.timelineItem}>
              <View style={styles.timelineLeft}>
                <Text style={styles.timelineYear}>{milestone.year}</Text>
              </View>
              <View style={styles.timelineMiddle}>
                <View style={styles.timelineDot} />
                {index < milestones.length - 1 && <View style={styles.timelineLine} />}
              </View>
              <View style={styles.timelineRight}>
                <Text style={styles.timelineEvent}>{milestone.event}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Recognition */}
    
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F3",
  },
  founderSection: {
    alignItems: "center",
    padding: 24,
    backgroundColor: "#FFFFFF",
    marginBottom: 2,
  },
  founderImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
  },
  founderName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2C3E50",
    marginBottom: 4,
  },
  founderTitle: {
    fontSize: 16,
    color: "#7F8C8D",
    marginBottom: 20,
  },
  founderStory: {
    fontSize: 15,
    color: "#34495E",
    lineHeight: 24,
    textAlign: "center",
    fontStyle: "italic",
  },
  visionMissionSection: {
    padding: 24,
    gap: 20,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 24,
    borderRadius: 16,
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
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 12,
    backgroundColor: "#F0F3F5",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#2C3E50",
    marginBottom: 12,
  },
  cardText: {
    fontSize: 15,
    color: "#5D6D7E",
    lineHeight: 22,
  },
  valuesSection: {
    padding: 24,
    backgroundColor: "#FFFFFF",
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2C3E50",
    marginBottom: 20,
  },
  valuesList: {
    gap: 16,
  },
  valueItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  valueDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#E67E22",
  },
  valueText: {
    fontSize: 16,
    color: "#34495E",
  },
  timelineSection: {
    padding: 24,
  },
  timeline: {
    marginTop: 8,
  },
  timelineItem: {
    flexDirection: "row",
    minHeight: 80,
  },
  timelineLeft: {
    flex: 0.3,
    alignItems: "flex-end",
    paddingRight: 16,
  },
  timelineYear: {
    fontSize: 16,
    fontWeight: "600",
    color: "#E67E22",
  },
  timelineMiddle: {
    width: 40,
    alignItems: "center",
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#E67E22",
    zIndex: 1,
  },
  timelineLine: {
    position: "absolute",
    top: 12,
    width: 2,
    height: 68,
    backgroundColor: "#E8D5C4",
  },
  timelineRight: {
    flex: 1,
    paddingLeft: 16,
  },
  timelineEvent: {
    fontSize: 15,
    color: "#34495E",
    lineHeight: 20,
  },
  recognitionSection: {
    alignItems: "center",
    padding: 32,
    backgroundColor: "#FFFFFF",
    marginTop: 2,
    marginBottom: 24,
  },
  recognitionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#2C3E50",
    marginTop: 16,
    marginBottom: 12,
  },
  recognitionText: {
    fontSize: 15,
    color: "#5D6D7E",
    textAlign: "center",
    lineHeight: 24,
  },
});