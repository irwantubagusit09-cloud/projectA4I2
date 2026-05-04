// Pearl tracking dummy data
export interface TrackingData {
  id: string;
  origin: string;
  rfidUid: string;
  dnaHash: string;
  status: 'verified' | 'pending' | 'unverified';
  timestamp: string;
  stages: Array<{
    stage: string;
    title: string;
    meta: string;
    desc: string;
    completed: boolean;
  }>;
  // Extended details for pearl-details page
  details?: {
    name: string;
    nameID: string;
    price: string;
    size: string;
    weight: string;
    quality: string;
    color: string;
    shape: string;
    luster: string;
    image: string;
    description: string;
    descriptionID: string;
    certificateUrl?: string;
  };
}

export const TRACKING_DATA: Record<string, TrackingData> = {
  'GDP001': {
    id: 'GDP001',
    origin: 'Lombok Selatan / Farm Cluster 04',
    rfidUid: '88X-GDP-LOMBOK-V01',
    dnaHash: '0xA71C...9F23',
    status: 'verified',
    timestamp: '2026-04-15T10:30:00Z',
    details: {
      name: 'South Sea Pearl - Premium Golden',
      nameID: 'Mutiara Laut Selatan - Golden Premium',
      price: 'USD 4,500',
      size: '12-14mm',
      weight: '8.5 grams',
      quality: 'AAA+',
      color: 'Golden',
      shape: 'Near Round',
      luster: 'Exceptional',
      image: '/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg',
      description: 'A masterpiece South Sea pearl with exceptional golden luster and near-perfect spherical shape. Cultivated in the pristine waters of South Lombok, this pearl represents the pinnacle of Indonesian marine craftsmanship.',
      descriptionID: 'Mutiara Laut Selatan dengan kilau emas luar biasa dan bentuk hampir sempurna. Dibudidayakan di perairan jernih Lombok Selatan, mutiara ini mewakili puncak keahlian maritim Indonesia.',
      certificateUrl: '/documents/certificate-GDP001.pdf'
    },
    stages: [
      {
        stage: '01',
        title: 'Lombok Origin',
        meta: 'Origin Ref',
        desc: 'The asset starts from a clear cultivation source that can be referenced as the initial origin point.',
        completed: true
      },
      {
        stage: '02',
        title: 'RFID Identity',
        meta: 'RFID UID',
        desc: 'Each pearl receives a unique RFID UID so the physical asset has a trackable identity.',
        completed: true
      },
      {
        stage: '03',
        title: 'Provenance Record',
        meta: 'Event Log',
        desc: 'Key touchpoints such as cultivation, quality verification, and trade readiness are logged consistently.',
        completed: true
      },
      {
        stage: '04',
        title: 'Blockchain Verification',
        meta: 'Hash Anchor',
        desc: 'Critical records are hashed and linked to a digital record to protect asset history integrity.',
        completed: true
      },
      {
        stage: '05',
        title: 'Technical Proof',
        meta: 'Proof Screen',
        desc: 'The user sees origin, RFID-UID, DNA-HASH, and verification status on the proof artifact screen.',
        completed: true
      }
    ]
  },
  'GDP002': {
    id: 'GDP002',
    origin: 'Lombok Utara / Farm Cluster 02',
    rfidUid: '88X-GDP-LOMBOK-V02',
    dnaHash: '0xB82D...8E34',
    status: 'verified',
    timestamp: '2026-04-20T14:20:00Z',
    details: {
      name: 'South Sea Pearl - White Elegance',
      nameID: 'Mutiara Laut Selatan - Putih Elegan',
      price: 'USD 3,800',
      size: '11-13mm',
      weight: '7.2 grams',
      quality: 'AAA',
      color: 'White',
      shape: 'Round',
      luster: 'Excellent',
      image: '/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg',
      description: 'Classic white South Sea pearl with brilliant luster and perfect round shape. Ideal for luxury jewelry and investment portfolio diversification.',
      descriptionID: 'Mutiara Laut Selatan putih klasik dengan kilau cemerlang dan bentuk bulat sempurna. Ideal untuk perhiasan mewah dan diversifikasi portofolio investasi.',
      certificateUrl: '/documents/certificate-GDP002.pdf'
    },
    stages: [
      {
        stage: '01',
        title: 'Lombok Origin',
        meta: 'Origin Ref',
        desc: 'The asset starts from a clear cultivation source that can be referenced as the initial origin point.',
        completed: true
      },
      {
        stage: '02',
        title: 'RFID Identity',
        meta: 'RFID UID',
        desc: 'Each pearl receives a unique RFID UID so the physical asset has a trackable identity.',
        completed: true
      },
      {
        stage: '03',
        title: 'Provenance Record',
        meta: 'Event Log',
        desc: 'Key touchpoints such as cultivation, quality verification, and trade readiness are logged consistently.',
        completed: true
      },
      {
        stage: '04',
        title: 'Blockchain Verification',
        meta: 'Hash Anchor',
        desc: 'Critical records are hashed and linked to a digital record to protect asset history integrity.',
        completed: true
      },
      {
        stage: '05',
        title: 'Technical Proof',
        meta: 'Proof Screen',
        desc: 'The user sees origin, RFID-UID, DNA-HASH, and verification status on the proof artifact screen.',
        completed: false
      }
    ]
  },
  'GDP003': {
    id: 'GDP003',
    origin: 'Lombok Tengah / Farm Cluster 07',
    rfidUid: '88X-GDP-LOMBOK-V03',
    dnaHash: '0xC93E...7D45',
    status: 'verified',
    timestamp: '2026-04-25T09:15:00Z',
    details: {
      name: 'South Sea Pearl - Silver Champagne',
      nameID: 'Mutiara Laut Selatan - Champagne Perak',
      price: 'USD 5,200',
      size: '14-16mm',
      weight: '9.8 grams',
      quality: 'AAAA',
      color: 'Silver Champagne',
      shape: 'Drop',
      luster: 'Mirror-like',
      image: '/asset%20foto/WhatsApp%20Image%202026-02-06%20at%2019.27.41.jpeg',
      description: 'Rare silver champagne pearl with extraordinary size and mirror-like luster. The unique drop shape makes it perfect for statement pendant designs.',
      descriptionID: 'Mutiara champagne perak langka dengan ukuran luar biasa dan kilau seperti cermin. Bentuk drop yang unik membuatnya sempurna untuk desain liontin statement.',
      certificateUrl: '/documents/certificate-GDP003.pdf'
    },
    stages: [
      {
        stage: '01',
        title: 'Lombok Origin',
        meta: 'Origin Ref',
        desc: 'The asset starts from a clear cultivation source that can be referenced as the initial origin point.',
        completed: true
      },
      {
        stage: '02',
        title: 'RFID Identity',
        meta: 'RFID UID',
        desc: 'Each pearl receives a unique RFID UID so the physical asset has a trackable identity.',
        completed: true
      },
      {
        stage: '03',
        title: 'Provenance Record',
        meta: 'Event Log',
        desc: 'Key touchpoints such as cultivation, quality verification, and trade readiness are logged consistently.',
        completed: true
      },
      {
        stage: '04',
        title: 'Blockchain Verification',
        meta: 'Hash Anchor',
        desc: 'Critical records are hashed and linked to a digital record to protect asset history integrity.',
        completed: true
      },
      {
        stage: '05',
        title: 'Technical Proof',
        meta: 'Proof Screen',
        desc: 'The user sees origin, RFID-UID, DNA-HASH, and verification status on the proof artifact screen.',
        completed: true
      }
    ]
  }
};

// Indonesian version of stages
export const TRACKING_DATA_ID: Record<string, TrackingData> = {
  'GDP001': {
    ...TRACKING_DATA['GDP001'],
    stages: [
      {
        stage: '01',
        title: 'Asal Lombok',
        meta: 'Origin Ref',
        desc: 'Aset dimulai dari sumber budidaya yang jelas dan dapat dirujuk sebagai origin awal.',
        completed: true
      },
      {
        stage: '02',
        title: 'Identitas RFID',
        meta: 'RFID UID',
        desc: 'Setiap mutiara diberi UID RFID agar aset fisik memiliki identitas unik yang bisa dilacak.',
        completed: true
      },
      {
        stage: '03',
        title: 'Catatan Provenans',
        meta: 'Event Log',
        desc: 'Touchpoint penting seperti budidaya, verifikasi kualitas, dan kesiapan perdagangan dicatat konsisten.',
        completed: true
      },
      {
        stage: '04',
        title: 'Verifikasi Blockchain',
        meta: 'Hash Anchor',
        desc: 'Data penting di-hash dan ditautkan ke catatan digital untuk menjaga integritas riwayat aset.',
        completed: true
      },
      {
        stage: '05',
        title: 'Bukti Teknis',
        meta: 'Proof Screen',
        desc: 'User melihat origin, RFID-UID, DNA-HASH, dan status verifikasi pada layar proof artifact.',
        completed: true
      }
    ]
  },
  'GDP002': {
    ...TRACKING_DATA['GDP002'],
    stages: [
      {
        stage: '01',
        title: 'Asal Lombok',
        meta: 'Origin Ref',
        desc: 'Aset dimulai dari sumber budidaya yang jelas dan dapat dirujuk sebagai origin awal.',
        completed: true
      },
      {
        stage: '02',
        title: 'Identitas RFID',
        meta: 'RFID UID',
        desc: 'Setiap mutiara diberi UID RFID agar aset fisik memiliki identitas unik yang bisa dilacak.',
        completed: true
      },
      {
        stage: '03',
        title: 'Catatan Provenans',
        meta: 'Event Log',
        desc: 'Touchpoint penting seperti budidaya, verifikasi kualitas, dan kesiapan perdagangan dicatat konsisten.',
        completed: true
      },
      {
        stage: '04',
        title: 'Verifikasi Blockchain',
        meta: 'Hash Anchor',
        desc: 'Data penting di-hash dan ditautkan ke catatan digital untuk menjaga integritas riwayat aset.',
        completed: true
      },
      {
        stage: '05',
        title: 'Bukti Teknis',
        meta: 'Proof Screen',
        desc: 'User melihat origin, RFID-UID, DNA-HASH, dan status verifikasi pada layar proof artifact.',
        completed: false
      }
    ]
  },
  'GDP003': {
    ...TRACKING_DATA['GDP003'],
    stages: [
      {
        stage: '01',
        title: 'Asal Lombok',
        meta: 'Origin Ref',
        desc: 'Aset dimulai dari sumber budidaya yang jelas dan dapat dirujuk sebagai origin awal.',
        completed: true
      },
      {
        stage: '02',
        title: 'Identitas RFID',
        meta: 'RFID UID',
        desc: 'Setiap mutiara diberi UID RFID agar aset fisik memiliki identitas unik yang bisa dilacak.',
        completed: true
      },
      {
        stage: '03',
        title: 'Catatan Provenans',
        meta: 'Event Log',
        desc: 'Touchpoint penting seperti budidaya, verifikasi kualitas, dan kesiapan perdagangan dicatat konsisten.',
        completed: true
      },
      {
        stage: '04',
        title: 'Verifikasi Blockchain',
        meta: 'Hash Anchor',
        desc: 'Data penting di-hash dan ditautkan ke catatan digital untuk menjaga integritas riwayat aset.',
        completed: true
      },
      {
        stage: '05',
        title: 'Bukti Teknis',
        meta: 'Proof Screen',
        desc: 'User melihat origin, RFID-UID, DNA-HASH, dan status verifikasi pada layar proof artifact.',
        completed: true
      }
    ]
  }
};
