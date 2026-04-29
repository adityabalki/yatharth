import React, { useEffect, useMemo, useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Image,
  Dimensions,
  TouchableOpacity,
  Modal,
  Pressable,
  StatusBar,
  Platform,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { ChevronLeft, ChevronRight, X } from "lucide-react-native";

const { width } = Dimensions.get("window");
const imageWidth = (width - 36) / 3;

const galleryImages = [
  { id: "1", image: require("../assets/images/education.png"), category: "Education" },
  { id: "2", image: require("../assets/images/disaster.png"), category: "Community Support" },
  { id: "3", image: require("../assets/images/womenh.png"), category: "Women’s Health" },
  { id: "4", image: require("../assets/images/healthcare.png"), category: "Healthcare" },
  { id: "5", image: require("../assets/images/recog.png"), category: "Recognition" },
  { id: "6", image: require("../assets/images/main.png"), category: "Foundation" },
  { id: "7", image: require("../assets/images/PHOTO-2025-08-20-18-06-14.jpg"), category: "Our Work" },
  { id: "8", image: require("../assets/images/PHOTO-2025-08-20-18-06-15.jpg"), category: "Our Work" },
  { id: "9", image: require("../assets/images/PHOTO-2025-08-20-18-06-15_1.jpg"), category: "Our Work" },
  { id: "10", image: require("../assets/images/PHOTO-2025-08-20-18-06-15_2.jpg"), category: "Our Work" },
  { id: "11", image: require("../assets/images/PHOTO-2025-08-20-18-06-16.jpg"), category: "Our Work" },
  { id: "12", image: require("../assets/images/PHOTO-2025-08-20-18-06-16_1.jpg"), category: "Our Work" },
];

export default function GalleryScreen() {
  const { imageId } = useLocalSearchParams<{ imageId?: string }>();

  const [viewerVisible, setViewerVisible] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const selected = useMemo(() => galleryImages[selectedIndex], [selectedIndex]);

  useEffect(() => {
    if (!imageId) return;
    const index = galleryImages.findIndex((img) => img.id === imageId);
    if (index >= 0) {
      setSelectedIndex(index);
      setViewerVisible(true);
    }
  }, [imageId]);

  const openViewer = (index: number) => {
    setSelectedIndex(index);
    setViewerVisible(true);
  };

  const closeViewer = () => setViewerVisible(false);

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/programs");
  };

  const goPrev = () =>
    setSelectedIndex((current) =>
      (current - 1 + galleryImages.length) % galleryImages.length
    );

  const goNext = () =>
    setSelectedIndex((current) => (current + 1) % galleryImages.length);

  return (
    <>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={handleBack}
            activeOpacity={0.8}
          >
            <ChevronLeft size={20} color="#2C3E50" />
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Photo Gallery</Text>
          <Text style={styles.headerSubtitle}>Moments that inspire change</Text>
        </View>

        <View style={styles.masonryContainer}>
          <View style={styles.column}>
            {galleryImages
              .filter((_, index) => index % 3 === 0)
              .map((image, index) => {
                const originalIndex = index * 3;
                return (
                  <TouchableOpacity
                    key={image.id}
                    activeOpacity={0.9}
                    onPress={() => openViewer(originalIndex)}
                  >
                    <Image
                      source={image.image}
                      style={[
                        styles.image,
                        { height: index % 2 === 0 ? imageWidth * 1.2 : imageWidth * 0.8 },
                      ]}
                    />
                    <View style={styles.imageOverlay}>
                      <Text style={styles.imageCategory}>{image.category}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
          </View>

          <View style={styles.column}>
            {galleryImages
              .filter((_, index) => index % 3 === 1)
              .map((image, index) => {
                const originalIndex = index * 3 + 1;
                return (
                  <TouchableOpacity
                    key={image.id}
                    activeOpacity={0.9}
                    onPress={() => openViewer(originalIndex)}
                  >
                    <Image
                      source={image.image}
                      style={[
                        styles.image,
                        { height: index % 2 === 0 ? imageWidth * 0.9 : imageWidth * 1.3 },
                      ]}
                    />
                    <View style={styles.imageOverlay}>
                      <Text style={styles.imageCategory}>{image.category}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
          </View>

          <View style={styles.column}>
            {galleryImages
              .filter((_, index) => index % 3 === 2)
              .map((image, index) => {
                const originalIndex = index * 3 + 2;
                return (
                  <TouchableOpacity
                    key={image.id}
                    activeOpacity={0.9}
                    onPress={() => openViewer(originalIndex)}
                  >
                    <Image
                      source={image.image}
                      style={[
                        styles.image,
                        { height: index % 2 === 0 ? imageWidth * 1.1 : imageWidth * 0.9 },
                      ]}
                    />
                    <View style={styles.imageOverlay}>
                      <Text style={styles.imageCategory}>{image.category}</Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
          </View>
        </View>
      </ScrollView>

      <Modal
        visible={viewerVisible}
        transparent
        animationType="fade"
        onRequestClose={closeViewer}
      >
        <StatusBar barStyle="light-content" />
        <View style={styles.viewerBackdrop}>
          <Pressable style={styles.viewerBackdropPressable} onPress={closeViewer} />

          <View style={styles.viewerHeader}>
            <View style={styles.viewerHeaderText}>
              <Text style={styles.viewerCategory}>{selected?.category}</Text>
              <Text style={styles.viewerCount}>
                {selectedIndex + 1} / {galleryImages.length}
              </Text>
            </View>

            <Pressable onPress={closeViewer} style={styles.viewerClose}>
              <X size={22} color="#FFFFFF" />
            </Pressable>
          </View>

          <View style={styles.viewerBody}>
            <Pressable onPress={goPrev} style={styles.viewerNavLeft}>
              <ChevronLeft size={26} color="#FFFFFF" />
            </Pressable>

            {selected ? (
              <Image source={selected.image} style={styles.viewerImage} />
            ) : null}

            <Pressable onPress={goNext} style={styles.viewerNavRight}>
              <ChevronRight size={26} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF8F3",
  },
  header: {
    padding: 24,
    backgroundColor: "#FFFFFF",
  },
  backButton: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 16,
    paddingVertical: 8,
    paddingRight: 12,
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2C3E50",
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
  masonryContainer: {
    flexDirection: "row",
    padding: 12,
    gap: 6,
  },
  column: {
    flex: 1,
    gap: 6,
  },
  image: {
    width: imageWidth,
    borderRadius: 8,
    marginBottom: 6,
    resizeMode: "cover",
  },
  imageOverlay: {
    position: "absolute",
    bottom: 6,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 8,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  imageCategory: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "600",
  },
  viewerBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.92)",
    justifyContent: "center",
  },
  viewerBackdropPressable: {
    ...StyleSheet.absoluteFillObject,
  },
  viewerHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    paddingTop: Platform.OS === "ios" ? 54 : 24,
    paddingBottom: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  viewerHeaderText: {
    gap: 2,
  },
  viewerCategory: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  viewerCount: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 12,
    fontWeight: "600",
  },
  viewerClose: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  viewerBody: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
  },
  viewerImage: {
    width: width - 96,
    height: width - 96,
    maxHeight: 520,
    resizeMode: "contain",
    borderRadius: 12,
  },
  viewerNavLeft: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
    marginRight: 12,
  },
  viewerNavRight: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.12)",
    marginLeft: 12,
  },
});
