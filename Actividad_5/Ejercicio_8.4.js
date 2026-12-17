
import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;
import java.nio.file.*;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Locale;

class Empleado {
    final String nombre, apellidos, cargo, genero;
    final double salarioDia, otrosIngresos, salud, pension;
    final int dias;

    Empleado(String nombre, String apellidos, String cargo, String genero,
             double salarioDia, int dias, double otrosIngresos,
             double salud, double pension) {

        if (nombre.trim().isEmpty() || apellidos.trim().isEmpty()
                || dias < 1 || dias > 31)
            throw new IllegalArgumentException("Datos del empleado inválidos.");

        for (double valor : new double[]{salarioDia, otrosIngresos, salud, pension})
            if (!Double.isFinite(valor) || valor < 0)
                throw new IllegalArgumentException(
                    "Los valores deben ser números no negativos.");

        this.nombre = nombre.trim();
        this.apellidos = apellidos.trim();
        this.cargo = cargo;
        this.genero = genero;
        this.salarioDia = salarioDia;
        this.dias = dias;
        this.otrosIngresos = otrosIngresos;
        this.salud = salud;
        this.pension = pension;
    }

    double salarioMensual() {
        return dias * salarioDia + otrosIngresos - salud - pension;
    }
}

class Nomina {
    private final ArrayList<Empleado> empleados = new ArrayList<>();

    void agregar(Empleado empleado) {
        empleados.add(empleado);
    }

    java.util.List<Empleado> listar() {
        return java.util.Collections.unmodifiableList(empleados);
    }

    double total() {
        return empleados.stream()
                .mapToDouble(Empleado::salarioMensual).sum();
    }

    void guardar(Path carpeta) throws IOException {
        StringBuilder texto = new StringBuilder("NÓMINA DE EMPLEADOS\n\n");

        for (Empleado e : empleados) {
            texto.append(String.format(Locale.ROOT,
                "%s %s | Cargo: %s | Género: %s | Salario/día: %.2f | "
                + "Días: %d | Otros ingresos: %.2f | Salud: %.2f | "
                + "Pensión: %.2f | Salario mensual: %.2f%n",
                e.nombre, e.apellidos, e.cargo, e.genero,
                e.salarioDia, e.dias, e.otrosIngresos,
                e.salud, e.pension, e.salarioMensual()));
        }

        texto.append(String.format(Locale.ROOT,
                "%nTOTAL NÓMINA: %.2f%n", total()));

        Files.writeString(carpeta.resolve("Nómina.txt"), texto.toString());
    }
}

public class NominaApp extends JFrame {

    private final Nomina nomina = new Nomina();

    private final JLabel estado = new JLabel(
            "Empleados registrados: 0", SwingConstants.CENTER);

    public NominaApp() {
        super("Sistema de nómina | Ejercicio 8.4");

        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setSize(660, 350);
        setLocationRelativeTo(null);

        JMenuBar barra = new JMenuBar();
        JMenu menu = new JMenu("Nómina");

        opcion(menu, "Agregar empleado", this::agregarEmpleado);
        opcion(menu, "Calcular nómina", this::calcularNomina);
        opcion(menu, "Guardar archivo", this::guardarArchivo);

        barra.add(menu);
        setJMenuBar(barra);

        JPanel panel = new JPanel(new BorderLayout(12, 12));
        panel.setBorder(BorderFactory.createEmptyBorder(25, 25, 25, 25));

        JLabel titulo = new JLabel(
                "Gestión de nómina", SwingConstants.CENTER);

        titulo.setFont(titulo.getFont().deriveFont(Font.BOLD, 24f));
        panel.add(titulo, BorderLayout.NORTH);

        JPanel acciones = new JPanel(new GridLayout(3, 1, 8, 8));

        boton(acciones, "Agregar empleado", this::agregarEmpleado);
        boton(acciones, "Calcular nómina", this::calcularNomina);
        boton(acciones, "Guardar archivo", this::guardarArchivo);

        panel.add(acciones, BorderLayout.CENTER);
        panel.add(estado, BorderLayout.SOUTH);

        setContentPane(panel);
    }

    private void opcion(JMenu menu, String texto, Runnable accion) {
        JMenuItem item = new JMenuItem(texto);
        item.addActionListener(e -> accion.run());
        menu.add(item);
    }

    private void boton(JPanel panel, String texto, Runnable accion) {
        JButton b = new JButton(texto);
        b.addActionListener(e -> accion.run());
        panel.add(b);
    }

    private void agregarEmpleado() {

        JTextField nombre = new JTextField();
        JTextField apellidos = new JTextField();

        JComboBox<String> cargo = new JComboBox<>(
                new String[]{"Directivo", "Estratégico", "Operativo"});

        JComboBox<String> genero = new JComboBox<>(
                new String[]{"Femenino", "Masculino"});

        JTextField salario = new JTextField("0");
        JTextField otros = new JTextField("0");
        JTextField salud = new JTextField("0");
        JTextField pension = new JTextField("0");

        JSpinner dias = new JSpinner(
                new SpinnerNumberModel(1, 1, 31, 1));

        JPanel formulario = new JPanel(new GridLayout(0, 2, 8, 8));

        String[] etiquetas = {
            "Nombre", "Apellidos", "Cargo", "Género",
            "Salario por día", "Días trabajados", "Otros ingresos",
            "Pagos por salud", "Aporte pensiones"
        };

        JComponent[] campos = {
            nombre, apellidos, cargo, genero, salario,
            dias, otros, salud, pension
        };

        for (int i = 0; i < campos.length; i++) {
            formulario.add(new JLabel(etiquetas[i]));
            formulario.add(campos[i]);
        }

        while (JOptionPane.showConfirmDialog(
                this, formulario, "Agregar empleado",
                JOptionPane.OK_CANCEL_OPTION,
                JOptionPane.PLAIN_MESSAGE) == JOptionPane.OK_OPTION) {

            try {
                dias.commitEdit();

                nomina.agregar(new Empleado(
                    nombre.getText(),
                    apellidos.getText(),
                    (String) cargo.getSelectedItem(),
                    (String) genero.getSelectedItem(),
                    numero(salario),
                    (Integer) dias.getValue(),
                    numero(otros),
                    numero(salud),
                    numero(pension)
                ));

                estado.setText("Empleados registrados: "
                        + nomina.listar().size());

                JOptionPane.showMessageDialog(
                        this, "Empleado registrado correctamente.");

                return;

            } catch (Exception ex) {
                error("Revisa los datos: nombres, días "
                        + "y valores numéricos no negativos.");
            }
        }
    }

    private double numero(JTextField campo) {
        return Double.parseDouble(
                campo.getText().trim().replace(',', '.'));
    }

    private void calcularNomina() {

        DefaultTableModel modelo = new DefaultTableModel(
                new String[]{"Nombre", "Apellidos", "Salario mensual"}, 0) {

            public boolean isCellEditable(int fila, int columna) {
                return false;
            }
        };

        for (Empleado e : nomina.listar()) {
            modelo.addRow(new Object[]{
                e.nombre, e.apellidos, dinero(e.salarioMensual())
            });
        }

        JPanel panel = new JPanel(new BorderLayout(8, 8));

        JScrollPane scroll = new JScrollPane(new JTable(modelo));
        scroll.setPreferredSize(new Dimension(520, 180));
        panel.add(scroll);

        JLabel total = new JLabel(
                "Total de la nómina: " + dinero(nomina.total()));

        total.setFont(total.getFont().deriveFont(Font.BOLD, 16f));
        panel.add(total, BorderLayout.SOUTH);

        JOptionPane.showMessageDialog(
                this, panel, "Calcular nómina",
                JOptionPane.PLAIN_MESSAGE);
    }

    private void guardarArchivo() {

        JFileChooser selector = new JFileChooser();
        selector.setFileSelectionMode(JFileChooser.DIRECTORIES_ONLY);
        selector.setDialogTitle("Seleccione la carpeta de destino");

        if (selector.showSaveDialog(this) != JFileChooser.APPROVE_OPTION)
            return;

        Path carpeta = selector.getSelectedFile().toPath();

        if (Files.exists(carpeta.resolve("Nómina.txt"))
                && JOptionPane.showConfirmDialog(this,
                "Nómina.txt ya existe. ¿Reemplazarlo?",
                "Confirmar",
                JOptionPane.YES_NO_OPTION) != JOptionPane.YES_OPTION)
            return;

        try {
            nomina.guardar(carpeta);

            JOptionPane.showMessageDialog(
                    this, "Archivo Nómina.txt guardado.");

        } catch (IOException ex) {
            error("No se pudo guardar el archivo: " + ex.getMessage());
        }
    }

    private String dinero(double valor) {
        return String.format(new Locale("es", "CO"), "$ %,.2f", valor);
    }

    private void error(String mensaje) {
        JOptionPane.showMessageDialog(
                this, mensaje, "Error", JOptionPane.ERROR_MESSAGE);
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(
                () -> new NominaApp().setVisible(true));
    }
}
