import { useEffect, useState } from "react";
import { TRACKING_DATA, TRACKING_DATA_ID, type TrackingData } from "@/lib/tracking-data";
import { Language } from "@/context/language-context";

// Authoritative ERP API endpoint URL
const ERP_API_BASE_URL = process.env.NEXT_PUBLIC_ERP_API_URL || "http://localhost:3000";

export function usePearlData(id: string, language: Language) {
  const normalizedId = (id || "").toUpperCase();
  const staticSource = language === "ID" ? TRACKING_DATA_ID : TRACKING_DATA;
  const initialData = staticSource[normalizedId] || TRACKING_DATA[normalizedId] || null;

  const [data, setData] = useState<TrackingData | null>(initialData);
  const [loading, setLoading] = useState<boolean>(!initialData);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchRealPearlFromERP() {
      try {
        if (!normalizedId) return;

        // Query the authoritative ERP API endpoint instead of the database
        const url = `${ERP_API_BASE_URL}/api/serial-numbers?search=${encodeURIComponent(normalizedId)}`;
        const response = await fetch(url, {
          method: "GET",
          headers: {
            "Accept": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`ERP API returned status ${response.status}`);
        }

        const json = await response.json();
        
        // Match the serial number in the returned array
        const serialRow = Array.isArray(json.data) 
          ? json.data.find((row: any) => row.serial_no?.toUpperCase() === normalizedId)
          : null;

        if (serialRow && active) {
          const custom = (serialRow.custom_fields as any) || {};

          // Construct TrackingData
          const mappedData: TrackingData = {
            id: serialRow.serial_no,
            origin: custom.origin || serialRow.location || "Lombok / Cultivation Farm",
            rfidUid: custom.rfidUid || `RFID-${serialRow.serial_no}`,
            dnaHash: custom.dnaHash || "0xDNA..." + serialRow.serial_no.slice(-4),
            status: serialRow.status === "Active" ? "verified" : "pending",
            timestamp: serialRow.created_at || new Date().toISOString(),
            stages: custom.stages || [
              {
                stage: "01",
                title: language === "ID" ? "Budidaya Asal" : "Origin Harvest",
                meta: "Cultivation",
                desc: language === "ID" ? "Budidaya di lokasi kluster." : "Cultivated at sustainable farm clusters.",
                completed: true
              },
              {
                stage: "02",
                title: language === "ID" ? "Registrasi RFID" : "RFID Registration",
                meta: "RFID Tagged",
                desc: language === "ID" ? "Pemasangan tag RFID fisik." : "Physical RFID tag attached to asset.",
                completed: true
              },
              {
                stage: "03",
                title: language === "ID" ? "Penilaian Kualitas" : "Quality Inspection",
                meta: "Graded",
                desc: language === "ID" ? "Pemeriksaan ukuran, kilau, dan bentuk." : "Graded for size, luster, shape and color.",
                completed: true
              },
              {
                stage: "04",
                title: language === "ID" ? "Jaminan Blockchain" : "Blockchain Anchor",
                meta: "On-chain",
                desc: language === "ID" ? "Hash DNA terdaftar pada ledger." : "DNA hash anchored on tamper-proof ledger.",
                completed: true
              }
            ],
            details: {
              name: custom.name || serialRow.item_name || `South Sea Pearl - ${serialRow.serial_no}`,
              nameID: custom.nameID || serialRow.item_name || `Mutiara Laut Selatan - ${serialRow.serial_no}`,
              price: custom.price || "USD 3,500",
              size: custom.size || "11-13mm",
              weight: custom.weight || "7.5g",
              quality: custom.quality || "AAA",
              color: custom.color || "Golden",
              shape: custom.shape || "Round",
              luster: custom.luster || "Excellent",
              image: custom.image || "/asset%20foto/download%20(1).jpg",
              description: custom.description || serialRow.description || "A premium authentic South Sea pearl.",
              descriptionID: custom.descriptionID || serialRow.description || "Mutiara Laut Selatan premium asli.",
              certificateUrl: custom.certificateUrl || undefined
            }
          };

          setData(mappedData);
          setError(null);
        } else if (!serialRow && active) {
          setData(initialData);
        }
      } catch (err: any) {
        console.warn("Failed to fetch from authoritative ERP API, using static mock fallback:", err.message);
        if (active) {
          setData(initialData);
          setError(err.message || "Failed to load data");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchRealPearlFromERP();

    return () => {
      active = false;
    };
  }, [normalizedId, language]);

  return { data, loading, error };
}
