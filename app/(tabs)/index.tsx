import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const API_URL = "http://2.24.68.126:8080";

const DATAS = ["13/05/2026", "14/05/2026", "15/05/2026", "18/05/2026"];
const HORARIOS = ["08:00", "09:00", "10:00", "13:00", "14:00", "15:00"];

export default function HomeScreen() {
  const [especialidades, setEspecialidades] = useState<any[]>([]);
  const [profissionais, setProfissionais] = useState<any[]>([]);
  const [especialidadeSelecionada, setEspecialidadeSelecionada] = useState<any>(null);
  const [profissionalSelecionado, setProfissionalSelecionado] = useState<any>(null);
  const [dataSelecionada, setDataSelecionada] = useState<string | null>(null);
  const [horarioSelecionado, setHorarioSelecionado] = useState<string | null>(null);
  const [consultaAgendada, setConsultaAgendada] = useState(false);
  const [loading, setLoading] = useState(true);

  async function carregarDados() {
    try {
      const [resEspecialidades, resProfissionais] = await Promise.all([
        fetch(`${API_URL}/especialidades`),
        fetch(`${API_URL}/profissionais`),
      ]);

      setEspecialidades(await resEspecialidades.json());
      setProfissionais(await resProfissionais.json());
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  function resetar() {
    setEspecialidadeSelecionada(null);
    setProfissionalSelecionado(null);
    setDataSelecionada(null);
    setHorarioSelecionado(null);
    setConsultaAgendada(false);
  }

  function voltar() {
    if (consultaAgendada) {
      setConsultaAgendada(false);
      setHorarioSelecionado(null);
    } else if (dataSelecionada) {
      setDataSelecionada(null);
    } else if (profissionalSelecionado) {
      setProfissionalSelecionado(null);
    } else if (especialidadeSelecionada) {
      setEspecialidadeSelecionada(null);
    }
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#047857" />
        <Text style={styles.loadingText}>Carregando dados da UBS...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        {(especialidadeSelecionada || profissionalSelecionado || dataSelecionada || consultaAgendada) && (
          <TouchableOpacity onPress={voltar} style={styles.backButton}>
            <Text style={styles.backText}>← Voltar</Text>
          </TouchableOpacity>
        )}

        <Text style={styles.logo}>AgendAí!</Text>
        <Text style={styles.descricao}>
          Agendamento digital de consultas e procedimentos da UBS.
        </Text>
      </View>

      {!especialidadeSelecionada && !consultaAgendada && (
        <>
          <View style={styles.dashboard}>
            <View>
              <Text style={styles.dashboardNumber}>{especialidades.length}</Text>
              <Text style={styles.dashboardLabel}>especialidades</Text>
            </View>

            <View>
              <Text style={styles.dashboardNumber}>{profissionais.length}</Text>
              <Text style={styles.dashboardLabel}>profissionais</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Escolha a especialidade</Text>

          <FlatList
            data={especialidades}
            keyExtractor={(item, index) => String(item.id ?? index)}
            contentContainerStyle={styles.lista}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.card}
                onPress={() => setEspecialidadeSelecionada(item)}
              >
                <View style={styles.iconCircle}>
                  <Text style={styles.iconText}>+</Text>
                </View>

                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{item.nome}</Text>
                  <Text style={styles.cardSubtitle}>
                    Código: {item.codEspecialidade}
                  </Text>
                </View>

                <Text style={styles.arrow}>›</Text>
              </TouchableOpacity>
            )}
          />
        </>
      )}

      {especialidadeSelecionada && !profissionalSelecionado && !consultaAgendada && (
        <>
          <View style={styles.selectedBox}>
            <Text style={styles.selectedLabel}>Especialidade selecionada</Text>
            <Text style={styles.selectedTitle}>{especialidadeSelecionada.nome}</Text>
          </View>

          <Text style={styles.sectionTitle}>Escolha o profissional</Text>

          <FlatList
            data={profissionais}
            keyExtractor={(item, index) => String(item.id ?? index)}
            contentContainerStyle={styles.lista}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.card}
                onPress={() => setProfissionalSelecionado(item)}
              >
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{(item.nome || "P").charAt(0)}</Text>
                </View>

                <View style={styles.cardContent}>
                  <Text style={styles.cardTitle}>{item.nome}</Text>
                  <Text style={styles.cardSubtitle}>
                    {item.crm ? `CRM: ${item.crm}` : "Profissional da UBS"}
                  </Text>
                  <Text style={styles.cardSubtitle}>
                    {item.email || item.funcional || "Atendimento disponível"}
                  </Text>
                </View>

                <Text style={styles.arrow}>›</Text>
              </TouchableOpacity>
            )}
          />
        </>
      )}

      {especialidadeSelecionada &&
        profissionalSelecionado &&
        !dataSelecionada &&
        !consultaAgendada && (
          <ScrollView>
            <View style={styles.selectedBox}>
              <Text style={styles.selectedLabel}>Pré-agendamento</Text>
              <Text style={styles.selectedTitle}>{especialidadeSelecionada.nome}</Text>
              <Text style={styles.selectedSubTitle}>
                Profissional: {profissionalSelecionado.nome}
              </Text>
            </View>

            <Text style={styles.sectionTitle}>Escolha a data</Text>

            <View style={styles.horariosGrid}>
              {DATAS.map((data) => (
                <TouchableOpacity
                  key={data}
                  style={styles.horarioCard}
                  onPress={() => setDataSelecionada(data)}
                >
                  <Text style={styles.horarioText}>{data}</Text>
                  <Text style={styles.horarioSubText}>Disponível</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        )}

      {especialidadeSelecionada &&
        profissionalSelecionado &&
        dataSelecionada &&
        !consultaAgendada && (
          <ScrollView>
            <View style={styles.selectedBox}>
              <Text style={styles.selectedLabel}>Data selecionada</Text>
              <Text style={styles.selectedTitle}>{dataSelecionada}</Text>
              <Text style={styles.selectedSubTitle}>
                Profissional: {profissionalSelecionado.nome}
              </Text>
            </View>

            <Text style={styles.sectionTitle}>Horários disponíveis</Text>

            <View style={styles.horariosGrid}>
              {HORARIOS.map((horario) => (
                <TouchableOpacity
                  key={horario}
                  style={styles.horarioCard}
                  onPress={() => {
                    setHorarioSelecionado(horario);
                    setConsultaAgendada(true);
                  }}
                >
                  <Text style={styles.horarioText}>{horario}</Text>
                  <Text style={styles.horarioSubText}>Disponível</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        )}

      {consultaAgendada && (
        <ScrollView>
          <View style={styles.confirmCard}>
            <View style={styles.successCircle}>
              <Text style={styles.successIcon}>✓</Text>
            </View>

            <Text style={styles.confirmTitle}>Consulta agendada</Text>
            <Text style={styles.confirmText}>
              Seu agendamento foi registrado com sucesso.
            </Text>

            <View style={styles.infoLine}>
              <Text style={styles.infoLabel}>Especialidade</Text>
              <Text style={styles.infoValue}>{especialidadeSelecionada?.nome}</Text>
            </View>

            <View style={styles.infoLine}>
              <Text style={styles.infoLabel}>Profissional</Text>
              <Text style={styles.infoValue}>{profissionalSelecionado?.nome}</Text>
            </View>

            <View style={styles.infoLine}>
              <Text style={styles.infoLabel}>Data</Text>
              <Text style={styles.infoValue}>{dataSelecionada}</Text>
            </View>

            <View style={styles.infoLine}>
              <Text style={styles.infoLabel}>Horário</Text>
              <Text style={styles.infoValue}>{horarioSelecionado}</Text>
            </View>

            <TouchableOpacity style={styles.primaryButton} onPress={resetar}>
              <Text style={styles.primaryButtonText}>Novo agendamento</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#ECFDF5",
    paddingHorizontal: 22,
    paddingTop: 50,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#ECFDF5",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#047857",
  },
  header: {
    backgroundColor: "#064E3B",
    padding: 24,
    borderRadius: 28,
    marginBottom: 18,
  },
  backButton: {
    marginBottom: 12,
  },
  backText: {
    color: "#D1FAE5",
    fontSize: 16,
    fontWeight: "700",
  },
  logo: {
    fontSize: 42,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  descricao: {
    marginTop: 8,
    fontSize: 16,
    lineHeight: 22,
    color: "#D1FAE5",
  },
  dashboard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 22,
    marginBottom: 22,
  },
  dashboardNumber: {
    fontSize: 34,
    fontWeight: "900",
    color: "#047857",
  },
  dashboardLabel: {
    color: "#64748B",
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 23,
    fontWeight: "900",
    color: "#0F172A",
    marginBottom: 14,
  },
  lista: {
    paddingBottom: 40,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    marginBottom: 14,
    flexDirection: "row",
    alignItems: "center",
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 18,
    backgroundColor: "#D1FAE5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  iconText: {
    fontSize: 30,
    fontWeight: "900",
    color: "#047857",
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 20,
    backgroundColor: "#047857",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: "900",
    color: "#FFFFFF",
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#111827",
  },
  cardSubtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "#64748B",
  },
  arrow: {
    fontSize: 36,
    color: "#047857",
    fontWeight: "800",
  },
  selectedBox: {
    backgroundColor: "#D1FAE5",
    borderRadius: 22,
    padding: 18,
    marginBottom: 22,
  },
  selectedLabel: {
    fontSize: 14,
    color: "#047857",
    fontWeight: "700",
  },
  selectedTitle: {
    marginTop: 4,
    fontSize: 24,
    fontWeight: "900",
    color: "#064E3B",
  },
  selectedSubTitle: {
    marginTop: 6,
    fontSize: 15,
    color: "#047857",
    fontWeight: "700",
  },
  horariosGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  horarioCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 20,
    marginBottom: 14,
    alignItems: "center",
  },
  horarioText: {
    fontSize: 20,
    fontWeight: "900",
    color: "#064E3B",
    textAlign: "center",
  },
  horarioSubText: {
    marginTop: 6,
    fontSize: 14,
    color: "#047857",
    fontWeight: "700",
  },
  confirmCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 28,
    padding: 26,
    marginTop: 8,
  },
  successCircle: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: "#D1FAE5",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
  },
  successIcon: {
    fontSize: 46,
    color: "#047857",
    fontWeight: "900",
  },
  confirmTitle: {
    fontSize: 28,
    fontWeight: "900",
    color: "#064E3B",
    textAlign: "center",
    marginTop: 16,
  },
  confirmText: {
    textAlign: "center",
    color: "#64748B",
    marginTop: 8,
    marginBottom: 22,
    fontSize: 15,
  },
  infoLine: {
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  infoLabel: {
    fontSize: 13,
    color: "#64748B",
    fontWeight: "700",
  },
  infoValue: {
    marginTop: 4,
    fontSize: 17,
    color: "#111827",
    fontWeight: "900",
  },
  primaryButton: {
    backgroundColor: "#047857",
    padding: 18,
    borderRadius: 18,
    marginTop: 12,
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "900",
    textAlign: "center",
  },
});