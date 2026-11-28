using System;
using System.Diagnostics;
using System.IO;
using System.Reflection;
using System.Windows.Forms;

internal static class Launcher
{
    [STAThread]
    private static void Main(string[] args)
    {
        try
        {
            if (args.Length == 1 && args[0] == "--self-test")
            {
                using (Stream resource = Assembly.GetExecutingAssembly().GetManifestResourceStream("IBRA.Index"))
                    Environment.ExitCode = resource != null && resource.Length > 0 ? 0 : 1;
                return;
            }
            string directory = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "IBRA CRAFT AI");
            Directory.CreateDirectory(directory);
            string page = Path.Combine(directory, "index.html");
            using (Stream input = Assembly.GetExecutingAssembly().GetManifestResourceStream("IBRA.Index"))
            using (FileStream output = File.Create(page)) input.CopyTo(output);
            Process.Start(new ProcessStartInfo(page) { UseShellExecute = true });
        }
        catch (Exception error)
        {
            MessageBox.Show(error.Message, "IBRA CRAFT AI", MessageBoxButtons.OK, MessageBoxIcon.Error);
            Environment.ExitCode = 1;
        }
    }
}
