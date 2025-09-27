import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [prodi, setProdi] = useState("");
  const [nilai, setNilai] = useState("");
  const [hasil, setHasil] = useState("");

  const cekKelulusan = () => {
    const skor = parseInt(nilai);

    if (!nama || !nim || !prodi || !nilai) {
      setHasil("⚠️ Harap isi semua data.");
    } else if (isNaN(skor)) {
      setHasil("⚠️ Nilai harus berupa angka.");
    } else if (skor >= 60) {
      setHasil(`✅ ${nama} (${nim} - ${prodi}) Lulus`);
    } else {
      setHasil(`❌ ${nama} (${nim} - ${prodi}) Tidak Lulus`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cek Kelulusan</Text>

      <TextInput
        style={styles.input}
        placeholder="Masukkan Nama"
        value={nama}
        onChangeText={setNama}
      />
      <TextInput
        style={styles.input}
        placeholder="Masukkan NIM"
        value={nim}
        onChangeText={setNim}
      />
      <TextInput
        style={styles.input}
        placeholder="Masukkan Prodi"
        value={prodi}
        onChangeText={setProdi}
      />
      <TextInput
        style={styles.input}
        placeholder="Masukkan Nilai"
        keyboardType="numeric"
        value={nilai}
        onChangeText={setNilai}
      />

      <Button title="Cek Kelulusan" onPress={cekKelulusan} color="#4CAF50" />

      {hasil !== "" && <Text style={styles.hasil}>{hasil}</Text>}

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f4f6f9',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  hasil: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
});
