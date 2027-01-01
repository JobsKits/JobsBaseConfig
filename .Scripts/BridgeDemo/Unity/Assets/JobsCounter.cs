using System.Runtime.InteropServices;
using UnityEngine;
using UnityEngine.Scripting;

// 将脚本挂在名为 JobsCounter 的场景对象上。Web 模板只调用 Increment。
public sealed class JobsCounter : MonoBehaviour
{
    private int count;

#if UNITY_WEBGL && !UNITY_EDITOR
    [DllImport("__Internal")] private static extern void JobsCounterReady();
    [DllImport("__Internal")] private static extern void JobsCounterResult(int id, int value);
#endif

    private void Start()
    {
#if UNITY_WEBGL && !UNITY_EDITOR
        JobsCounterReady();
#endif
    }

    [Preserve]
    public void Increment(string request)
    {
        if (!int.TryParse(request, out int id) || id < 1 || id >= 1000000000)
            return;

        count++;
        transform.Rotate(0f, 30f, 0f, Space.World);
#if UNITY_WEBGL && !UNITY_EDITOR
        JobsCounterResult(id, count);
#endif
    }

    private void OnGUI()
    {
        GUI.Label(new Rect(12, 12, Screen.width - 24, 36), "Unity WebGL   /   " + count);
    }
}
