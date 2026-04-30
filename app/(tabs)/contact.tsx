import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Linking,
  Platform,
} from "react-native";
import { MapPin, Phone, Mail, Globe, Facebook, Twitter, Instagram, Linkedin } from "lucide-react-native";

export default function ContactScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!name || !email || !message) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
    Alert.alert("Success", "Thank you for your message. We'll get back to you soon!");
    setName("");
    setEmail("");
    setMessage("");
  };

  const openLink = (url: string) => {
    Linking.openURL(url);
  };

  const openMap = () => {
    const address = "Hope Foundation, MG Road, Mumbai, Maharashtra 400001";
    const url = Platform.select({
      ios: `maps:0,0?q=${address}`,
      android: `geo:0,0?q=${address}`,
      default: `https://www.google.com/maps/search/?api=1&query=${address}`,
    });
    Linking.openURL(url);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Contact Form */}
      <View style={styles.formSection}>
        <Text style={styles.sectionTitle}>Get in Touch</Text>
        <Text style={styles.sectionSubtitle}>
          We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </Text>

        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Your Name"
              value={name}
              onChangeText={setName}
              placeholderTextColor="#95A5A6"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              placeholder="your.email@example.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor="#95A5A6"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Message</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Your message here..."
              value={message}
              onChangeText={setMessage}
              multiline
              numberOfLines={5}
              textAlignVertical="top"
              placeholderTextColor="#95A5A6"
            />
          </View>

          <TouchableOpacity 
            style={styles.submitButton}
            onPress={handleSubmit}
            activeOpacity={0.8}
          >
            <Text style={styles.submitButtonText}>Send Message</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Contact Information */}
      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Contact Information</Text>

        <TouchableOpacity style={styles.infoCard} onPress={openMap}>
          <View style={styles.iconContainer}>
            <MapPin size={24} color="#E67E22" />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Address</Text>
            <Text style={styles.infoText}>
            Yatharth Welfare Foundation{"\n"}
            Registration Number-Nagpur/0000192/2017{"\n"}
            Hudkeshwar,{"\n"}
            Nagpur, Maharashtra 440034
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.infoCard}
          onPress={() => Linking.openURL("tel:+919876543210")}
        >
          <View style={styles.iconContainer}>
            <Phone size={24} color="#E67E22" />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Phone</Text>
            <Text style={styles.infoText}>+91 8459296392</Text>
            <Text style={styles.infoSubtext}>Mon-Sat, 9:00 AM - 6:00 PM</Text>
          </View>
        </TouchableOpacity>



        <TouchableOpacity 
          style={styles.infoCard}
          onPress={() => openLink("https://yatharthwelfarefoundationnagpur.in")}
        >
          <View style={styles.iconContainer}>
            <Globe size={24} color="#E67E22" />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Website</Text>
            <Text style={styles.infoText}>www.yatharthwelfarefoundationnagpur.in</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Developer Info */}
      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Website Developer</Text>
        <TouchableOpacity
          style={styles.infoCard}
          onPress={() => Linking.openURL("mailto:aditya.balki@gmail.com")}
        >
          <View style={styles.iconContainer}>
            <Mail size={24} color="#E67E22" />
          </View>
          <View style={styles.infoContent}>
            <Text style={styles.infoTitle}>Developer</Text>
            <Text style={styles.infoText}>aditya.balki@gmail.com</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Social Media */}
      <View style={styles.socialSection}>
        <Text style={styles.socialTitle}>Follow Us</Text>
        <View style={styles.socialIcons}>
          <TouchableOpacity 
            style={styles.socialIcon}
            onPress={() => openLink("https://www.facebook.com/yatharthfoundationin")}
          >
            <Facebook size={24} color="#1877F2" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Map Placeholder */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F3",
  },
  formSection: {
    padding: 24,
    backgroundColor: "#FFFFFF",
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#2C3E50",
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 15,
    color: "#7F8C8D",
    marginBottom: 24,
    lineHeight: 22,
  },
  form: {
    gap: 20,
  },
  inputContainer: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#34495E",
  },
  input: {
    backgroundColor: "#F8F9FA",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: "#2C3E50",
    borderWidth: 1,
    borderColor: "#E8E8E8",
  },
  textArea: {
    minHeight: 120,
    paddingTop: 16,
  },
  submitButton: {
    backgroundColor: "#E67E22",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  infoSection: {
    padding: 24,
    paddingTop: 32,
  },
  infoCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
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
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#FFF0E5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 14,
    color: "#7F8C8D",
    marginBottom: 4,
  },
  infoText: {
    fontSize: 16,
    color: "#2C3E50",
    lineHeight: 22,
  },
  infoSubtext: {
    fontSize: 14,
    color: "#95A5A6",
    marginTop: 4,
  },
  socialSection: {
    alignItems: "center",
    paddingVertical: 32,
    backgroundColor: "#FFFFFF",
    marginTop: 2,
  },
  socialTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2C3E50",
    marginBottom: 20,
  },
  socialIcons: {
    flexDirection: "row",
    gap: 24,
  },
  socialIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#F8F9FA",
    justifyContent: "center",
    alignItems: "center",
  },
  mapContainer: {
    margin: 24,
    height: 200,
    borderRadius: 12,
    overflow: "hidden",
  },
  mapPlaceholder: {
    flex: 1,
    backgroundColor: "#F0E6DC",
    justifyContent: "center",
    alignItems: "center",
  },
  mapText: {
    marginTop: 12,
    fontSize: 16,
    color: "#7F8C8D",
  },
});