import React, { useRef } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  Dimensions,
  Animated,
  Platform,
} from "react-native";
import { Quote } from "lucide-react-native";

const { width } = Dimensions.get("window");

const stories = [
  {
    id: "1",
    name: "Priya",
    age: "12 years old",
    location: "Rural Nagpur District, Maharashtra",
    story:
      "With regular learning support and school materials, I’m back in school and improving every day. I want to become a teacher and help other children in my village.",
    image: "https://images.unsplash.com/photo-1571210862729-78a52d3779a2?w=400",
    program: "Education & Child Welfare",
  },
  {
    id: "2",
    name: "Ramesh",
    age: "45 years old",
    location: "Nagpur, Maharashtra",
    story:
      "A free health check-up helped me catch my blood sugar early. With guidance on diet, medicines, and follow-ups, I’m healthier and able to work regularly again.",
    image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400",
    program: "Healthcare for the Underprivileged",
  },
  {
    id: "3",
    name: "Sunita",
    age: "32 years old",
    location: "Rural Nagpur District, Maharashtra",
    story:
      "The menstrual hygiene awareness sessions helped me understand safe practices and share the information with other women in my community. It changed how we talk about health at home.",
    image: "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=400",
    program: "Women’s Health & Awareness",
  },
];

const statistics = [
  { number: "5,000+", label: "Lives Impacted (Nagpur & Rural)" },
  { number: "15+", label: "Villages Reached (Nagpur District)" },
  { number: "50+", label: "Volunteers" },
  { number: "8+", label: "Years of Service" },
];

export default function ImpactScreen() {
  const scrollX = useRef(new Animated.Value(0)).current;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Statistics */}
      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>Our Impact in Nagpur & Rural Areas</Text>
        <View style={styles.statsGrid}>
          {statistics.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <Text style={styles.statNumber}>{stat.number}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Success Stories */}
      <View style={styles.storiesSection}>
        <Text style={styles.sectionTitle}>Success Stories</Text>
        <Text style={styles.sectionSubtitle}>Real people, real change</Text>
        
        <ScrollView
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: false }
          )}
          scrollEventThrottle={16}
        >
          {stories.map((story, index) => (
            <View key={story.id} style={styles.storyCard}>
              <View style={styles.quoteIcon}>
                <Quote size={24} color="#E67E22" />
              </View>
              <Image source={{ uri: story.image }} style={styles.storyImage} />
              <Text style={styles.storyText}>"{story.story}"</Text>
              <View style={styles.storyAuthor}>
                <Text style={styles.authorName}>{story.name}</Text>
                <Text style={styles.authorDetails}>{story.age} • {story.location}</Text>
                <Text style={styles.programTag}>{story.program}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Pagination Dots */}
        <View style={styles.pagination}>
          {stories.map((_, index) => {
            const inputRange = [
              (index - 1) * width,
              index * width,
              (index + 1) * width,
            ];
            const dotWidth = scrollX.interpolate({
              inputRange,
              outputRange: [8, 24, 8],
              extrapolate: "clamp",
            });
            const opacity = scrollX.interpolate({
              inputRange,
              outputRange: [0.3, 1, 0.3],
              extrapolate: "clamp",
            });
            return (
              <Animated.View
                key={index}
                style={[
                  styles.dot,
                  { width: dotWidth, opacity },
                ]}
              />
            );
          })}
        </View>
      </View>

      {/* Testimonials */}
      <View style={styles.testimonialsSection}>
        <Text style={styles.sectionTitle}>What People Say</Text>
        
        <View style={styles.testimonialCard}>
          <Text style={styles.testimonialText}>
            "Yatharth Welfare Foundation’s community support has helped our village families get timely essentials and access to services when they need it most."
          </Text>
          <Text style={styles.testimonialAuthor}>Community Leader, Nagpur District</Text>
        </View>

        <View style={styles.testimonialCard}>
          <Text style={styles.testimonialText}>
            "Their focus on education is remarkable. Children who were falling behind are now attending school regularly with confidence."
          </Text>
          <Text style={styles.testimonialAuthor}>Local Teacher, Nagpur</Text>
        </View>

        <View style={styles.testimonialCard}>
          <Text style={styles.testimonialText}>
            "The health check-up camps have been a blessing. Early screening and guidance made a real difference for many families here."
          </Text>
          <Text style={styles.testimonialAuthor}>Community Health Volunteer, Rural Nagpur</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F3",
  },
  statsSection: {
    padding: 24,
    backgroundColor: "#FFFFFF",
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2C3E50",
    marginBottom: 20,
  },
  sectionSubtitle: {
    fontSize: 16,
    color: "#7F8C8D",
    marginBottom: 24,
  },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  statCard: {
    width: (width - 48 - 16) / 2,
    backgroundColor: "#FFF8F3",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#E67E22",
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: "#7F8C8D",
  },
  storiesSection: {
    paddingVertical: 24,
    paddingHorizontal: 24,
  },
  storyCard: {
    width: width - 48,
    marginHorizontal: 24,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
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
  quoteIcon: {
    position: "absolute",
    top: 20,
    left: 20,
    zIndex: 1,
  },
  storyImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 20,
  },
  storyText: {
    fontSize: 16,
    color: "#34495E",
    lineHeight: 24,
    textAlign: "center",
    fontStyle: "italic",
    marginBottom: 20,
  },
  storyAuthor: {
    alignItems: "center",
  },
  authorName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2C3E50",
    marginBottom: 4,
  },
  authorDetails: {
    fontSize: 14,
    color: "#7F8C8D",
    marginBottom: 8,
  },
  programTag: {
    fontSize: 12,
    color: "#E67E22",
    backgroundColor: "#FFF0E5",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  pagination: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
    gap: 8,
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "#E67E22",
  },
  testimonialsSection: {
    padding: 24,
  },
  testimonialCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    borderLeftWidth: 3,
    borderLeftColor: "#E67E22",
  },
  testimonialText: {
    fontSize: 15,
    color: "#34495E",
    lineHeight: 22,
    marginBottom: 12,
    fontStyle: "italic",
  },
  testimonialAuthor: {
    fontSize: 14,
    color: "#7F8C8D",
    fontWeight: "600",
  },
});
