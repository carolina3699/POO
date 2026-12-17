
import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;
import java.io.IOException;
import java.nio.file.*;
import java.util.*;
import java.util.List;

class Contacto {
    final String nombre, telefono;

    Contacto(String nombre, String telefono) {
        this.nombre = nombre.trim();
        this.telefono = telefono.trim();

        if (this.nombre.isEmpty() || this.nombre.contains("!")
                || this.nombre.matches(".*[\\r\\n].*")
                || !this.telefono.matches("[0-9]{7,15}")) {
            throw new IllegalArgumentException("Datos inválidos.");
        }
    }

    String linea() {
        return nombre + "!" + telefono;
    }
}

class Agenda {
    private final Path archivo;

    Agenda(Path archivo) {
        this.archivo = archivo;
    }

    List<Contacto> leer() throws IOException {
        List<Contacto> lista = new ArrayList<>();

        if (!Files.exists(archivo)) return lista;

        for (String linea : Files.readAllLines(archivo)) {
            if (linea.isBlank()) continue;

            String[] datos = linea.split("!", -1);

            if (datos.length != 2)
                throw new IOException("Archivo con formato inválido.");

            lista.add(new Contacto(datos[0], datos[1]));
        }

        return lista;
    }

    private void guardar(List<Contacto> lista) throws IOException {
        List<String> lineas = new ArrayList<>();

        for (Contacto c : lista)
            lineas.add(c.linea());

        Files.write(archivo, lineas);
    }

    private int buscar(List<Contacto> lista, String nombre) {
        for (int i = 0; i < lista.size(); i++) {
            if (lista.get(i).nombre.equalsIgnoreCase(nombre))
                return i;
        }

        return -1;
    }

    void crear(Contacto contacto) throws IOException {
        List<Contacto> lista = leer();

        if (buscar(lista, contacto.nombre) >= 0)
            throw new IllegalArgumentException("El contacto ya existe.");

        lista.add(contacto);
        guardar(lista);
    }

    void actualizar(Contacto contacto) throws IOException {
        List<Contacto> lista = leer();

        int i = buscar(lista, contacto.nombre);

        if (i < 0)
            throw new IllegalArgumentException("Contacto no encontrado.");

        lista.set(i, contacto);
        guardar(lista);
    }

    void eliminar(String nombre) throws IOException {
        List<Contacto> lista = leer();

        int i = buscar(lista, nombre);

        if (i < 0)
            throw new IllegalArgumentException("Contacto no encontrado.");

        lista.remove(i);
        guardar(lista);
    }
}

public class AgendaApp extends JFrame {

    private final Agenda agenda;

    private final JTextField nombre = new JTextField();
    private final JTextField telefono = new JTextField();

    private final JLabel estado = new JLabel("Lista de contactos");

    private final DefaultTableModel modelo = new DefaultTableModel(
            new String[]{"Nombre", "Teléfono"}, 0) {

        public boolean isCellEditable(int f, int c) {
            return false;
        }
    };

    private final JTable tabla = new JTable(modelo);
    private final JButton[] botones = new JButton[4];

    public AgendaApp(Path archivo) {

        super("Agenda de contactos - Actividad 6");

        agenda = new Agenda(archivo);

        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setSize(660, 460);
        setLocationRelativeTo(null);

        JPanel panel = new JPanel(new BorderLayout(12, 12));

        panel.setBorder(
                BorderFactory.createEmptyBorder(20, 20, 20, 20));

        JPanel superior = new JPanel(new BorderLayout(8, 8));

        JLabel titulo = new JLabel("Gestión de contactos", 0);

        titulo.setFont(
                titulo.getFont().deriveFont(Font.BOLD, 23f));

        superior.add(titulo, BorderLayout.NORTH);

        JPanel campos = new JPanel(new GridLayout(2, 2, 8, 8));

        campos.add(new JLabel("Nombre:"));
        campos.add(nombre);

        campos.add(new JLabel("Teléfono:"));
        campos.add(telefono);

        superior.add(campos, BorderLayout.CENTER);

        JPanel acciones = new JPanel(new GridLayout(1, 4, 8, 8));

        String[] textos = {"Create", "Read", "Update", "Delete"};

        for (int i = 0; i < textos.length; i++) {

            final String accion = textos[i];

            botones[i] = new JButton(accion);

            botones[i].addActionListener(e -> operar(accion));

            acciones.add(botones[i]);
        }

        superior.add(acciones, BorderLayout.SOUTH);
        panel.add(superior, BorderLayout.NORTH);

        tabla.setRowHeight(26);

        tabla.setSelectionMode(
                ListSelectionModel.SINGLE_SELECTION);

        tabla.getSelectionModel().addListSelectionListener(e -> {

            int fila = tabla.getSelectedRow();

            if (!e.getValueIsAdjusting() && fila >= 0) {

                nombre.setText(
                        modelo.getValueAt(fila, 0).toString());

                telefono.setText(
                        modelo.getValueAt(fila, 1).toString());
            }
        });

        panel.add(new JScrollPane(tabla), BorderLayout.CENTER);
        panel.add(estado, BorderLayout.SOUTH);

        setContentPane(panel);

        operar("Read");
    }

    private void refrescar() throws IOException {

        List<Contacto> lista = agenda.leer();

        modelo.setRowCount(0);

        for (Contacto c : lista)
            modelo.addRow(new Object[]{c.nombre, c.telefono});
    }

    private void operar(String accion) {

        try {

            switch (accion) {

                case "Create":

                    agenda.crear(new Contacto(
                            nombre.getText(),
                            telefono.getText()));

                    break;

                case "Update":

                    agenda.actualizar(new Contacto(
                            nombre.getText(),
                            telefono.getText()));

                    break;

                case "Delete":

                    if (JOptionPane.showConfirmDialog(
                            this,
                            "¿Eliminar el contacto seleccionado?",
                            "Confirmar",
                            JOptionPane.YES_NO_OPTION)
                            != JOptionPane.YES_OPTION)
                        return;

                    agenda.eliminar(nombre.getText().trim());

                    break;

                case "Read":

                    break;
            }

            refrescar();

            nombre.setText("");
            telefono.setText("");

            estado.setText(
                    accion + " realizado. Contactos: "
                    + modelo.getRowCount());

        } catch (IOException | IllegalArgumentException ex) {

            JOptionPane.showMessageDialog(
                    this,
                    ex.getMessage(),
                    "Error",
                    JOptionPane.ERROR_MESSAGE);
        }
    }

    public static void main(String[] args) {

        SwingUtilities.invokeLater(() ->
            new AgendaApp(
                Paths.get("friendsContact.txt")).setVisible(true));
    }
}
