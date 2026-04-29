import React from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  TouchableOpacity,
  Platform,
  ImageSourcePropType,
} from "react-native";
import { useLocalSearchParams, usePathname, router } from "expo-router";
import { Users, Target, Calendar } from "lucide-react-native";

type ProgramDetail = {
  title: string;
  image: ImageSourcePropType;
  description: string;
  objectives: string[];
  impact: Record<string, string>;
  activities: string[];
};

const programDetails: Record<string, ProgramDetail> = {
  "1": {
    title: "Education & Child Welfare",
    image: require("../../assets/images/education.png"),
    description: "We support access to learning for orphans, farmers' children, and differently-abled children by helping them stay connected to education and essential care.",
    objectives: [
      "Provide education support to children from underserved families",
      "Help children continue school with dignity and confidence",
      "Support differently-abled children with inclusive opportunities",
      "Encourage families to prioritize long-term learning",
    ],
    impact: {
      children: "5,000+",
      families: "1,200+",
      villages: "25+",
      drives: "100+",
    },
    activities: [
      "Education material distribution",
      "School support for vulnerable children",
      "Community awareness for child welfare",
      "Mentorship and guidance sessions",
      "Support for differently-abled children",
    ],
  },
  "2": {
    title: "Disaster Relief & Community Support",
    image: require("../../assets/images/disaster.png"),
    description: "We extend timely help to families in crisis through food, essentials, and community support during difficult periods.",
    objectives: [
      "Provide quick support to families facing emergencies",
      "Distribute food and essential supplies during crisis situations",
      "Strengthen community response through local volunteers",
      "Reach vulnerable households with practical relief",
    ],
    impact: {
      people: "8,000+",
      families: "1,500+",
      villages: "30+",
      drives: "80+",
    },
    activities: [
      "Emergency food distribution",
      "Essential supplies for affected families",
      "Volunteer-led local support",
      "Community relief coordination",
      "Follow-up assistance after urgent needs are met",
    ],
  },
  "3": {
    title: "Women's Health & Awareness",
    image: require("../../assets/images/womenh.png"),
    description: "We spread menstrual hygiene awareness and support young girls and women with information, care, and confidence around health and dignity.",
    objectives: [
      "Create awareness around menstrual hygiene and women's health",
      "Reduce stigma through open community conversations",
      "Support young girls with practical health guidance",
      "Promote dignity, confidence, and preventive care",
    ],
    impact: {
      women: "3,000+",
      sessions: "60+",
      schools: "20+",
      villages: "25+",
    },
    activities: [
      "Menstrual hygiene awareness sessions",
      "Sanitary pad distribution drives",
      "School and community health talks",
      "Guidance sessions for adolescent girls",
      "Women-led outreach programs",
    ],
  },
  "4": {
    title: "Recognition & Advocacy",
    image: require("../../assets/images/recog.png"),
    description: "We work to make community needs visible and build recognition for social impact through advocacy, public engagement, and institutional support.",
    objectives: [
      "Highlight urgent needs from underserved communities",
      "Build trust with local leaders and institutions",
      "Advocate for stronger support systems",
      "Celebrate and amplify meaningful community impact",
    ],
    impact: {
      villages: "15+",
      events: "40+",
      partners: "25+",
      campaigns: "30+",
    },
    activities: [
      "Community advocacy campaigns",
      "Public awareness initiatives",
      "Partnership meetings and outreach",
      "Recognition of volunteers and contributors",
      "Documentation of impact stories",
    ],
  },
  "5": {
    title: "Healthcare for the Underprivileged",
    image: require("../../assets/images/healthcare.png"),
    description: "We work toward accessible healthcare for underprivileged families through medical support, awareness, and the larger vision of charitable healthcare facilities.",
    objectives: [
      "Improve healthcare access for families in need",
      "Support preventive care and health awareness",
      "Connect underprivileged people with medical help",
      "Work toward charitable healthcare infrastructure",
    ],
    impact: {
      people: "10,000+",
      camps: "100+",
      villages: "50+",
      doctors: "75+",
    },
    activities: [
      "General health check-up camps",
      "Medicine and treatment support",
      "Health awareness sessions",
      "Medical referrals for serious cases",
      "Planning support for charitable healthcare services",
    ],
  },
};

export default function ProgramDetailScreen() {
  const { id } = useLocalSearchParams();
  const pathname = usePathname();
  const pathProgramId = pathname.split("/").filter(Boolean).at(-1);
  const paramProgramId = Array.isArray(id) ? id[0] : id;
  const programId = paramProgramId ?? pathProgramId;
  const program = programDetails[programId ?? ""] || programDetails["1"];

  return (
    <ScrollView
      key={programId}
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Image source={program.image} style={styles.heroImage} />
      
      <View style={styles.content}>
        <Text style={styles.title}>{program.title}</Text>
        <Text style={styles.description}>{program.description}</Text>

        {/* Objectives */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Target size={24} color="#E67E22" />
            <Text style={styles.sectionTitle}>Objectives</Text>
          </View>
          {program.objectives.map((objective: string, index: number) => (
            <View key={index} style={styles.listItem}>
              <View style={styles.bullet} />
              <Text style={styles.listText}>{objective}</Text>
            </View>
          ))}
        </View>

        {/* Impact */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Users size={24} color="#E67E22" />
            <Text style={styles.sectionTitle}>Our Impact</Text>
          </View>
          <View style={styles.impactGrid}>
            {Object.entries(program.impact).map(([key, value]) => (
              <View key={key} style={styles.impactCard}>
                <Text style={styles.impactNumber}>{value as string}</Text>
                <Text style={styles.impactLabel}>
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Activities */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Calendar size={24} color="#E67E22" />
            <Text style={styles.sectionTitle}>Key Activities</Text>
          </View>
          {program.activities.map((activity: string, index: number) => (
            <View key={index} style={styles.activityItem}>
              <Text style={styles.activityNumber}>{(index + 1).toString().padStart(2, '0')}</Text>
              <Text style={styles.activityText}>{activity}</Text>
            </View>
          ))}
        </View>

        {/* CTA */}
        <TouchableOpacity 
          style={styles.ctaButton}
          onPress={() => router.push("/contact")}
          activeOpacity={0.8}
        >
          <Text style={styles.ctaButtonText}>Get Involved</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F3",
  },
  heroImage: {
    width: "100%",
    height: 250,
  },
  content: {
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2C3E50",
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: "#5D6D7E",
    lineHeight: 24,
    marginBottom: 32,
  },
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#2C3E50",
  },
  listItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
    paddingLeft: 8,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#E67E22",
    marginTop: 8,
    marginRight: 12,
  },
  listText: {
    flex: 1,
    fontSize: 15,
    color: "#34495E",
    lineHeight: 22,
  },
  impactGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  impactCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  impactNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#E67E22",
    marginBottom: 4,
  },
  impactLabel: {
    fontSize: 14,
    color: "#7F8C8D",
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    gap: 16,
  },
  activityNumber: {
    fontSize: 18,
    fontWeight: "600",
    color: "#E67E22",
  },
  activityText: {
    flex: 1,
    fontSize: 15,
    color: "#34495E",
  },
  ctaButton: {
    backgroundColor: "#E67E22",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  ctaButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
