
import javax.swing.*;
import javax.swing.table.DefaultTableModel;
import java.awt.*;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Locale;

class Huesped {

    final String nombre, apellidos, documento;
    final LocalDate ingreso;

    Huesped(String nombre, String apellidos,
            String documento, LocalDate ingreso) {

        if (nombre.trim().isEmpty()
                || apellidos.trim().isEmpty()
                || documento.trim().isEmpty()
                || ingreso == null)
            throw new IllegalArgumentException(
                    "Todos los campos son obligatorios.");

        this.nombre = nombre.trim();
        this.apellidos = apellidos.trim();
        this.documento = documento.trim();
        this.ingreso = ingreso;
    }
}

class Habitacion {

    final int numero, tarifa;
    private Huesped huesped;

    Habitacion(int numero, int tarifa) {
        this.numero = numero;
        this.tarifa = tarifa;
    }

    boolean disponible() {
        return huesped == null;
    }

    Huesped getHuesped() {
        return huesped;
    }

    void ocupar(Huesped nuevo) {
        if (!disponible())
            throw new IllegalStateException("La habitación está ocupada.");

        huesped = nuevo;
    }

    long dias(LocalDate salida) {

        if (disponible())
            throw new IllegalStateException("La habitación no está ocupada.");

        if (!salida.isAfter(huesped.ingreso))
            throw new IllegalArgumentException(
                    "La salida debe ser posterior al ingreso.");

        return ChronoUnit.DAYS.between(huesped.ingreso, salida);
    }

    long total(LocalDate salida) {
        return dias(salida) * tarifa;
    }

    void liberar(LocalDate salida) {
        dias(salida);
        huesped = null;
    }
}

class Hotel {

    private final Habitacion[] habitaciones = new Habitacion[10];

    Hotel() {
        for (int i = 0; i < habitaciones.length; i++) {
            habitaciones[i] = new Habitacion(
                    i + 1, i < 5 ? 120000 : 160000);
        }
    }

    Habitacion buscar(int numero) {

        if (numero < 1 || numero > 10)
            throw new IllegalArgumentException(
                    "Ingrese un número entre 1 y 10.");

        return habitaciones[numero - 1];
    }
}

public class HotelApp extends JFrame {

    private final Hotel hotel = new Hotel();

    private final DefaultTableModel modelo = new DefaultTableModel(
            new String[]{"Habitación", "Tarifa por día", "Estado"}, 0) {

        public boolean isCellEditable(int fila, int columna) {
            return false;
        }
    };

    private final JTable tabla = new JTable(modelo);

    public HotelApp() {

        super("Gestión de hotel | Ejercicio 8.5");

        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setSize(680, 470);
        setLocationRelativeTo(null);

        JMenuBar barra = new JMenuBar();
        JMenu menu = new JMenu("Hotel");

        JMenuItem consulta = new JMenuItem("Consultar habitaciones");
        JMenuItem salida = new JMenuItem("Salida de huéspedes");

        consulta.addActionListener(e -> consultar());
        salida.addActionListener(e -> registrarSalida());

        menu.add(consulta);
        menu.add(salida);
        barra.add(menu);

        setJMenuBar(barra);

        JPanel panel = new JPanel(new BorderLayout(10, 10));

        panel.setBorder(
                BorderFactory.createEmptyBorder(18, 18, 18, 18));

        JLabel titulo = new JLabel(
                "Habitaciones del hotel", SwingConstants.CENTER);

        titulo.setFont(titulo.getFont().deriveFont(Font.BOLD, 23f));

        panel.add(titulo, BorderLayout.NORTH);

        tabla.setRowHeight(25);
        tabla.setSelectionMode(ListSelectionModel.SINGLE_SELECTION);

        panel.add(new JScrollPane(tabla), BorderLayout.CENTER);

        JPanel acciones = new JPanel(new FlowLayout());

        JButton b1 = new JButton("Consultar habitaciones");
        JButton b2 = new JButton("Salida de huéspedes");

        b1.addActionListener(e -> consultar());
        b2.addActionListener(e -> registrarSalida());

        acciones.add(b1);
        acciones.add(b2);

        panel.add(acciones, BorderLayout.SOUTH);

        setContentPane(panel);
        actualizar();
    }

    private void actualizar() {

        modelo.setRowCount(0);

        for (int i = 1; i <= 10; i++) {

            Habitacion h = hotel.buscar(i);

            modelo.addRow(new Object[]{
                i,
                dinero(h.tarifa),
                h.disponible() ? "Disponible" : "No disponible"
            });
        }
    }

    private Habitacion solicitarHabitacion(String mensaje) {

        int fila = tabla.getSelectedRow();

        String texto = JOptionPane.showInputDialog(
                this, mensaje,
                fila < 0 ? "" : String.valueOf(fila + 1));

        if (texto == null)
            return null;

        try {
            return hotel.buscar(Integer.parseInt(texto.trim()));

        } catch (IllegalArgumentException ex) {
            error("Ingrese un número de habitación válido (1 a 10).");
            return null;
        }
    }

    private void consultar() {

        actualizar();

        Habitacion h = solicitarHabitacion(
                "Número de habitación a ocupar (1 a 10):");

        if (h == null)
            return;

        if (!h.disponible()) {
            error("La habitación ya está ocupada.");
            return;
        }

        JTextField nombre = new JTextField();
        JTextField apellidos = new JTextField();
        JTextField documento = new JTextField();

        JTextField ingreso = new JTextField(
                LocalDate.now().toString());

        JPanel panel = new JPanel(new GridLayout(0, 2, 8, 8));

        String[] etiquetas = {
            "Nombre", "Apellidos",
            "Documento", "Ingreso (AAAA-MM-DD)"
        };

        JTextField[] campos = {
            nombre, apellidos, documento, ingreso
        };

        for (int i = 0; i < campos.length; i++) {
            panel.add(new JLabel(etiquetas[i]));
            panel.add(campos[i]);
        }

        while (JOptionPane.showConfirmDialog(
                this, panel,
                "Registrar huésped - Habitación " + h.numero,
                JOptionPane.OK_CANCEL_OPTION,
                JOptionPane.PLAIN_MESSAGE) == JOptionPane.OK_OPTION) {

            try {
                h.ocupar(new Huesped(
                    nombre.getText(),
                    apellidos.getText(),
                    documento.getText(),
                    LocalDate.parse(ingreso.getText().trim())
                ));

                actualizar();

                JOptionPane.showMessageDialog(
                        this, "Ingreso registrado correctamente.");

                return;

            } catch (RuntimeException ex) {
                error("Complete los campos y use una fecha válida "
                        + "(AAAA-MM-DD).");
            }
        }
    }

    private void registrarSalida() {

        Habitacion h = solicitarHabitacion(
                "Número de habitación a entregar (1 a 10):");

        if (h == null)
            return;

        if (h.disponible()) {
            error("La habitación no está ocupada.");
            return;
        }

        JDialog dialogo = new JDialog(
                this, "Salida de huésped - Habitación " + h.numero, true);

        JPanel panel = new JPanel(new GridLayout(0, 2, 8, 8));

        panel.setBorder(
                BorderFactory.createEmptyBorder(15, 15, 15, 15));

        JTextField fecha = new JTextField(
                h.getHuesped().ingreso.plusDays(1).toString(), 12);

        JLabel dias = new JLabel("-");
        JLabel total = new JLabel("-");

        JButton calcular = new JButton("Calcular");
        JButton registrar = new JButton("Registrar salida");

        registrar.setEnabled(false);

        panel.add(new JLabel("Huésped"));

        panel.add(new JLabel(
                h.getHuesped().nombre + " " + h.getHuesped().apellidos));

        panel.add(new JLabel("Fecha de ingreso"));
        panel.add(new JLabel(h.getHuesped().ingreso.toString()));

        panel.add(new JLabel("Salida (AAAA-MM-DD)"));
        panel.add(fecha);

        panel.add(new JLabel("Días de alojamiento"));
        panel.add(dias);

        panel.add(new JLabel("Total a pagar"));
        panel.add(total);

        panel.add(calcular);
        panel.add(registrar);

        Runnable validar = () -> {

            registrar.setEnabled(false);
            dias.setText("-");
            total.setText("-");

            try {
                h.dias(LocalDate.parse(fecha.getText().trim()));
                calcular.setEnabled(true);

            } catch (RuntimeException ex) {
                calcular.setEnabled(false);
            }
        };

        fecha.getDocument().addDocumentListener(
                new javax.swing.event.DocumentListener() {

            public void insertUpdate(javax.swing.event.DocumentEvent e) {
                validar.run();
            }

            public void removeUpdate(javax.swing.event.DocumentEvent e) {
                validar.run();
            }

            public void changedUpdate(javax.swing.event.DocumentEvent e) {
                validar.run();
            }
        });

        calcular.addActionListener(e -> {

            try {
                LocalDate fin = LocalDate.parse(fecha.getText().trim());

                dias.setText(String.valueOf(h.dias(fin)));
                total.setText(dinero(h.total(fin)));

                registrar.setEnabled(true);

            } catch (RuntimeException ex) {
                error("La fecha de salida debe ser posterior al ingreso.");
            }
        });

        registrar.addActionListener(e -> {

            try {
                h.liberar(LocalDate.parse(fecha.getText().trim()));

                actualizar();
                dialogo.dispose();

                JOptionPane.showMessageDialog(
                        this, "Salida registrada. Habitación disponible.");

            } catch (RuntimeException ex) {
                error("Fecha inválida.");
            }
        });

        validar.run();

        dialogo.setContentPane(panel);
        dialogo.pack();
        dialogo.setLocationRelativeTo(this);
        dialogo.setVisible(true);
    }

    private String dinero(long valor) {
        return String.format(new Locale("es", "CO"), "$ %,d", valor);
    }

    private void error(String mensaje) {
        JOptionPane.showMessageDialog(
                this, mensaje, "Error", JOptionPane.ERROR_MESSAGE);
    }

    public static void main(String[] args) {
        SwingUtilities.invokeLater(
                () -> new HotelApp().setVisible(true));
    }
}
